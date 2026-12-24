import { ipcMain } from 'electron'

let currentUser: string | null = null

export function registerAuthHandlers(): void {
  ipcMain.handle('auth:login', (_event, username: unknown, password: unknown) => {
    if (typeof username !== 'string' || typeof password !== 'string') {
      return null
    }
    if (username === 'admin' && password === 'admin') {
      currentUser = username
      return currentUser
    }
    return null
  })

  ipcMain.handle('auth:current-user', () => currentUser)
  ipcMain.handle('auth:logout', () => (currentUser = null))
}
