// White TV Windows (Electron) shell.
// Loads the live GitHub Pages site so repo updates reach the app automatically;
// falls back to the bundled copy of the site if the live page cannot load.
const { app, BrowserWindow, shell } = require("electron");
const path = require("path");

const LIVE_URL = "https://whiteek9.github.io/white-tv/";

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    autoHideMenuBar: true,
    backgroundColor: "#060b16",
    title: "White TV",
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });

  let fellBack = false;
  win.webContents.on("did-fail-load", (_e, _code, _desc, _url, isMainFrame) => {
    if (isMainFrame && !fellBack) {
      fellBack = true;
      win.loadFile(path.join(__dirname, "www", "index.html"));
    }
  });

  // Keep White TV + channel/API pages in-app; open other links in the browser.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https:\/\/(whiteek9|iptv-org)\.github\.io\//.test(url)) {
      return { action: "allow" };
    }
    shell.openExternal(url);
    return { action: "deny" };
  });

  win.loadURL(LIVE_URL);
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
