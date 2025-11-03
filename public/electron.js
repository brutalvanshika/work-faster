const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// Check if we're in development mode
// In packaged app, app.isPackaged will be true
const isDev = !app.isPackaged;

// Listen for 'close-app' event (register once at top level)
ipcMain.on('close-app', () => {
    app.quit();
});

function createWindow() {
    const mainWindow = new BrowserWindow({
        title: 'WorkFaster',
        width: 400,
        height: 400,
        frame: false,
        titleBarStyle: 'hidden',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            enableRemoteModule: false,
        }
    });

    // Load URL based on environment
    if (isDev) {
        // Development: load from localhost
        mainWindow.loadURL('http://localhost:3000');
        // Open DevTools in development
        mainWindow.webContents.openDevTools();
    } else {
        // Production: load from build folder
        const appPath = app.getAppPath();
        const indexPath = path.join(appPath, 'build', 'index.html');
        mainWindow.loadFile(indexPath);
    }

    // Hide window buttons (three dots)
    mainWindow.setWindowButtonVisibility(false);

    // Hide menu bar
    mainWindow.setMenuBarVisibility(false);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});