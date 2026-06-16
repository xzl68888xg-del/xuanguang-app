const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 650,
    minWidth: 800,
    minHeight: 600,
    title: "XuanGuang - 加密自焚终端",
    icon: path.join(__dirname, 'logo.jpg'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false // 方便单机 Demo 调用，生产环境建议用 preload
    }
  });

  // 【核心功能】开启防截屏/防录屏保护
  // 在 Windows 上会使截屏窗口变黑，在 macOS 上会隐匿窗口
  win.setContentProtection(true);

  win.loadFile('index.html');
  
  // 移除默认顶部菜单栏
  win.setMenu(null);
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
