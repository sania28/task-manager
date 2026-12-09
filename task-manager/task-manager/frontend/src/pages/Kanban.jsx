import { useCallback, useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'
import TaskForm from '../components/TaskForm'
import { taskApi } from '../services/api'
import { connectTaskSocket, disconnectTaskSocket } from '../services/socket'
import { useAuth } from '../context/AuthContext'

const columns = [{key:'TODO',title:'To Do',tone:'todo'},{key:'IN_PROGRESS',title:'In Progress',tone:'progress'},{key:'DONE',title:'Done',tone:'done'}]
export default function Kanban() {
  const {user}=useAuth()
  const [tasks,setTasks]=useState([])
  const [loading,setLoading]=useState(true)
  const [connected,setConnected]=useState(false)
  const [error,setError]=useState('')
  const [showForm,setShowForm]=useState(false)
  const [editing,setEditing]=useState(null)
  const load=useCallback(async()=>{try{const {data}=await taskApi.getAll();setTasks(Array.isArray(data)?data:[])}catch{setError('Could not load tasks')}finally{setLoading(false)}},[])
  useEffect(()=>{load()},[load])
  useEffect(()=>{if(!user)return;connectTaskSocket(user.id,event=>{setTasks(current=>event.type==='CREATED'?[event.task,...current]:event.type==='UPDATED'?current.map(t=>t.id===event.task.id?event.task:t):event.type==='DELETED'?current.filter(t=>t.id!==event.taskId):current)},setConnected);return()=>disconnectTaskSocket()},[user])
  const save=async data=>{try{if(editing){const {data:updated}=await taskApi.update(editing.id,data);setTasks(c=>c.map(t=>t.id===updated.id?updated:t))}else{const {data:created}=await taskApi.create(data);setTasks(c=>[created,...c])}setShowForm(false);setEditing(null)}catch{setError('Could not save task')}}
  const move=async(task,status)=>{try{const {data}=await taskApi.update(task.id,{...task,status});setTasks(c=>c.map(t=>t.id===data.id?data:t))}catch{setError('Could not move task')}}
  return <div className="app-layout tf-app"><Sidebar/><main className="main-content tf-main"><Navbar connected={connected}/><div className="tf-dashboard tf-kanban-page"><div className="tf-panel-heading"><div><span className="tf-eyebrow">PLAN · ORGANIZE · ACHIEVE</span><h1>Kanban Board</h1><p>Move tasks through your workflow.</p></div><button className="tf-primary-button" onClick={()=>{setEditing(null);setShowForm(true)}}>＋ Add Task</button></div>{error&&<div className="tf-error">{error}</div>}{loading?<p className="tf-muted">Loading tasks…</p>:<div className="tf-board">{columns.map(col=><section className={'tf-board-column '+col.tone} key={col.key}><header><b>{col.title}</b><span>{tasks.filter(t=>t.status===col.key).length}</span></header>{tasks.filter(t=>t.status===col.key).map(task=><article className="tf-board-card" key={task.id} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',String(task.id))} onClick={()=>{setEditing(task);setShowForm(true)}}><h3>{task.title}</h3>{task.description&&<p>{task.description}</p>}<footer><small>{task.createdAt?new Date(task.createdAt).toLocaleDateString(): 'Task'}</small><select aria-label={'Move '+task.title} value={task.status} onClick={e=>e.stopPropagation()} onChange={e=>move(task,e.target.value)}>{columns.map(c=><option key={c.key} value={c.key}>{c.title}</option>)}</select></footer></article>)}<div className="tf-drop-zone" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const id=Number(e.dataTransfer.getData('text/plain'));const task=tasks.find(t=>t.id===id);if(task)move(task,col.key)}}>＋ Drop task here</div></section>)}</div>}</div></main>{showForm&&<TaskForm initialTask={editing} onSubmit={save} onCancel={()=>{setShowForm(false);setEditing(null)}}/>}</div>
}
