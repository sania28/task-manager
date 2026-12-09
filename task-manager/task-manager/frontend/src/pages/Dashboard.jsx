import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import TaskForm from '../components/TaskForm'
import { taskApi } from '../services/api'
import { connectTaskSocket, disconnectTaskSocket } from '../services/socket'
import { useAuth } from '../context/AuthContext'

const columns = [
  { key: 'TODO', title: 'To Do', tone: 'todo', icon: '○' },
  { key: 'IN_PROGRESS', title: 'In Progress', tone: 'progress', icon: '◷' },
  { key: 'DONE', title: 'Done', tone: 'done', icon: '✓' },
]
const shortDate = (value) => value ? new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : ''

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [connected, setConnected] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [quickTitle, setQuickTitle] = useState('')
  const [range, setRange] = useState('Week')

  const displayName = user?.fullName || user?.name || 'there'
  const loadTasks = useCallback(async () => {
    setLoading(true); setError('')
    try { const { data } = await taskApi.getAll(); setTasks(Array.isArray(data) ? data : []) }
    catch { setError('Could not load tasks. Please refresh the page.') }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { loadTasks() }, [loadTasks])
  useEffect(() => {
    if (!user) return
    connectTaskSocket(user.id, (event) => {
      setTasks((current) => {
        if (event.type === 'CREATED') return current.some(t => t.id === event.task.id) ? current : [event.task, ...current]
        if (event.type === 'UPDATED') return current.map(t => t.id === event.task.id ? event.task : t)
        if (event.type === 'DELETED') return current.filter(t => t.id !== event.taskId)
        return current
      })
    }, setConnected)
    return () => disconnectTaskSocket()
  }, [user])

  const total = tasks.length
  const done = tasks.filter(t => t.status === 'DONE').length
  const todo = tasks.filter(t => t.status === 'TODO').length
  const progress = tasks.filter(t => t.status === 'IN_PROGRESS').length
  const completion = total ? Math.round(done / total * 100) : 0
  const recent = useMemo(() => [...tasks].sort((a,b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0)).slice(0,4), [tasks])
  const activityText = (task) => task.status === 'DONE' ? 'Completed' : task.status === 'IN_PROGRESS' ? 'Moved to In Progress' : 'Task in To Do'
  const openCreate = () => { setEditingTask(null); setShowForm(true) }
  const saveTask = async (data) => {
    try {
      if (editingTask) {
        const { data: updated } = await taskApi.update(editingTask.id, data)
        setTasks(current => current.map(t => t.id === updated.id ? updated : t))
      } else {
        const { data: created } = await taskApi.create(data)
        setTasks(current => [created, ...current])
      }
      setShowForm(false); setEditingTask(null); setQuickTitle('')
    } catch { setError('Could not save task. Please try again.') }
  }
  const quickAdd = async (event) => {
    event.preventDefault()
    if (!quickTitle.trim()) return
    await saveTask({ title: quickTitle.trim(), description: '', status: 'TODO' })
  }
  const moveTask = async (task, status) => {
    if (task.status === status) return
    try {
      const { data } = await taskApi.update(task.id, { ...task, status })
      setTasks(current => current.map(t => t.id === data.id ? data : t))
    } catch { setError('Could not update task status.') }
  }

  return <div className="app-layout tf-app"><Sidebar /><main className="main-content tf-main">
    <Navbar connected={connected} />
    <div className="tf-dashboard">
      <header className="tf-welcome">
        <div className="tf-orbit tf-orbit-one" /><div className="tf-orbit tf-orbit-two" />
        <div><span className="tf-eyebrow">YOUR PERSONAL WORKSPACE</span>
          <h1>Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, <em>{displayName.split(' ')[0]}!</em> 👋</h1>
          <p>Let's make today productive and achieve your goals!</p>
        </div>
        <div className="tf-date-pill">▦ {new Date().toLocaleDateString(undefined, { weekday:'short', month:'short', day:'numeric', year:'numeric' })}</div>
      </header>

      {error && <div className="tf-error">{error}</div>}
      <section className="tf-stats">
        <article className="tf-stat stat-violet"><span className="tf-stat-icon">✓</span><div><small>Total Tasks</small><strong>{total}</strong><label>All your tasks</label></div><b>✦</b></article>
        <article className="tf-stat stat-blue"><span className="tf-stat-icon">◉</span><div><small>Completed</small><strong>{done}</strong><label>{completion}% of total</label></div><b>↗</b></article>
        <article className="tf-stat stat-amber"><span className="tf-stat-icon">◷</span><div><small>Pending</small><strong>{todo}</strong><label>Waiting to start</label></div><b>✦</b></article>
        <article className="tf-stat stat-pink"><span className="tf-stat-icon">⚡</span><div><small>In Progress</small><strong>{progress}</strong><label>Currently active</label></div><b>↗</b></article>
        <article className="tf-stat stat-purple"><span className="tf-stat-icon">♛</span><div><small>Productivity</small><strong>{completion}%</strong><label>Completion rate</label></div><b>✦</b></article>
      </section>

      <section className="tf-middle">
        <article className="tf-panel tf-progress-panel">
          <div className="tf-panel-heading"><div><span className="tf-eyebrow">ANALYTICS</span><h2>Your Progress</h2></div>
            <div className="tf-range">{['Week','Month','Year'].map(item => <button key={item} className={range === item ? 'active' : ''} onClick={() => setRange(item)}>{item}</button>)}</div>
          </div>
          <div className="tf-chart-area">
            <div className="tf-donut" style={{'--done': total ? done/total*100 : 0, '--progress': total ? progress/total*100 : 0}}><div><strong>{completion}%</strong><span>Completed</span></div></div>
            <div className="tf-legend"><p><i className="legend-done"/>Completed <b>{done}</b></p><p><i className="legend-progress"/>In Progress <b>{progress}</b></p><p><i className="legend-todo"/>To Do <b>{todo}</b></p><small>{total} tasks in your workspace</small></div>
            <div className="tf-bars">{columns.map(col => { const value = tasks.filter(t => t.status === col.key).length; return <div className="tf-bar-wrap" key={col.key}><strong>{value}</strong><div className="tf-bar-track"><i className={col.tone} style={{height: total ? Math.max(value/total*100, value ? 8 : 0)+'%' : '0%'}}/></div><span>{col.title}</span></div> })}</div>
          </div>
          <div className="tf-progress-foot"><span>✦ Keep your momentum going</span><b>{completion}% complete</b></div>
        </article>

        <div className="tf-side-stack">
          <article className="tf-panel tf-quick-panel"><div className="tf-panel-heading"><h2>⚡ Quick Add Task</h2></div>
            <form onSubmit={quickAdd}><input value={quickTitle} onChange={e => setQuickTitle(e.target.value)} placeholder="What's your next task?" aria-label="New task title"/><div className="tf-quick-bottom"><span>◈ Priority: <b>Standard</b></span><button type="submit" disabled={!quickTitle.trim()}>Add Task <strong>＋</strong></button></div></form>
          </article>
          <article className="tf-panel tf-deadlines"><div className="tf-panel-heading"><h2>◷ Recent Tasks</h2><button onClick={() => navigate('/tasks')}>View All →</button></div>
            {recent.length ? recent.slice(0,3).map((task,i) => <div className="tf-deadline-row" key={task.id}><i className={'deadline-dot d'+i}/><span>{task.title}</span><small>{task.status === 'DONE' ? 'Done' : task.status === 'IN_PROGRESS' ? 'In progress' : 'To do'}</small></div>) : <p className="tf-muted">Your latest tasks will appear here.</p>}
          </article>
        </div>
      </section>

      <section className="tf-bottom">
        <article className="tf-panel tf-kanban-preview">
          <div className="tf-panel-heading"><h2>▦ Kanban Board</h2><button onClick={() => navigate('/kanban')}>View Board →</button></div>
          <div className="tf-mini-columns">{columns.map(col => <div className={'tf-mini-column '+col.tone} key={col.key}><div className="tf-mini-title"><b>{col.title}</b><span>{tasks.filter(t => t.status === col.key).length}</span></div>
            {tasks.filter(t => t.status === col.key).slice(0,3).map(task => <button className="tf-mini-task" key={task.id} onClick={() => {setEditingTask(task);setShowForm(true)}}><i/>{task.title}</button>)}
            {!tasks.some(t => t.status === col.key) && <p className="tf-empty-column">No tasks yet</p>}
            </div>)}</div>
        </article>
        <article className="tf-panel tf-activity"><div className="tf-panel-heading"><h2>⌁ Recent Activity</h2><button onClick={() => navigate('/tasks')}>View All →</button></div>
          {recent.length ? recent.map((task,i) => <div className="tf-activity-row" key={task.id}><span className={'tf-activity-icon a'+i}>{task.status === 'DONE' ? '✓' : task.status === 'IN_PROGRESS' ? '↗' : '+'}</span><div><p>{activityText(task)} <b>“{task.title}”</b></p><small>{shortDate(task.updatedAt || task.createdAt) || 'Recently'}</small></div></div>) : <p className="tf-muted">Activity will appear as you work on tasks.</p>}
        </article>
      </section>
      <div className="tf-footer-note"><span className={connected ? 'is-live' : ''}/> {connected ? 'Live updates connected' : 'Syncing workspace'} <span>Made for focused work ✦</span></div>
    </div>
  </main>
  {showForm && <TaskForm initialTask={editingTask} onSubmit={saveTask} onCancel={() => {setShowForm(false);setEditingTask(null)}}/>}
</div>
}
