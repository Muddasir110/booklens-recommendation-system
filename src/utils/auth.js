export const getUsersDB = () => {
  try { const stored = localStorage.getItem('booklens_users'); return stored ? JSON.parse(stored) : {}; } catch { return {}; }
}

export const saveUsersDB = (db) => {
  try { localStorage.setItem('booklens_users', JSON.stringify(db)); } catch (e) { console.error('Failed to save users:', e); }
}

export const getCurrentSession = () => {
  try { const session = localStorage.getItem('booklens_session'); return session ? JSON.parse(session) : null; } catch { return null; }
}

export const saveSession = (user) => {
  try { localStorage.setItem('booklens_session', JSON.stringify({ email: user.email, timestamp: Date.now() })); } catch (e) { console.error('Failed to save session:', e); }
}

export const clearSession = () => {
  try { localStorage.removeItem('booklens_session'); } catch (e) { console.error('Failed to clear session:', e); }
}
