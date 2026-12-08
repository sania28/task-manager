// The Week 7-8 Express API uses HTTP CRUD endpoints. The previous
// Spring Boot STOMP socket is intentionally disabled in this branch.
export function connectTaskSocket(_userId, _onEvent, onConnected) {
  onConnected?.(false)
  return null
}

export function disconnectTaskSocket() {
  // No socket connection is opened for the MERN integration.
}
