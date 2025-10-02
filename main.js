const { app, BrowserWindow } = require('electron');

function createWindow () {
  const win = new BrowserWindow({
    width: 500,
    height: 700,
    webPreferences: {
      nodeIntegration: true
    }
  });
  win.loadFile('todo.html'); // 👈 loads your to-do file
}

app.whenReady().then(() => {
  createWindow();
});
