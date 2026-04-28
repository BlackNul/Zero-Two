const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('zeroTwoAPI', {
  // Window controls
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  closeWindow: () => ipcRenderer.send('close-window'),
  maximizeWindow: () => ipcRenderer.send('maximize-window'),

  // Authentication
  startAuthentication: () => ipcRenderer.invoke('authenticate-start'),
  getAuthStatus: () => ipcRenderer.invoke('get-auth-status'),

  // Voice
  sendAudioData: (audioBuffer) => ipcRenderer.invoke('send-audio-data', audioBuffer),
  playTTS: (audioBuffer) => ipcRenderer.invoke('play-tts', audioBuffer),

  // Commands
  executeCommand: (command) => ipcRenderer.invoke('execute-command', command),
  sendConfirmation: (response) => ipcRenderer.invoke('send-confirmation', response),

  // Events
  onWakeWordDetected: (callback) => ipcRenderer.on('wake-word-detected', callback),
  onAuthResult: (callback) => ipcRenderer.on('auth-result', callback),
  onConfirmationRequest: (callback) => ipcRenderer.on('confirmation-request', callback),
  onSystemStatus: (callback) => ipcRenderer.on('system-status', callback),
  onMessage: (callback) => ipcRenderer.on('message', callback)
});
