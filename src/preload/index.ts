import { contextBridge } from 'electron'
import type { Api } from '../shared/api'
import { ipcRenderer } from 'electron/renderer'

const api: Api = {
  login: (username, password) => ipcRenderer.invoke('auth:login', username, password),
  getCurrentUser: () => ipcRenderer.invoke('auth:current-user'),
  logout: () => ipcRenderer.invoke('auth:logout')
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.api = api
}
