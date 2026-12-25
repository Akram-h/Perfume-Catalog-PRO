const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
function createWindow(){const win=new BrowserWindow({width:1400,height:900,minWidth:900,minHeight:650,autoHideMenuBar:true,backgroundColor:'#0b1528',webPreferences:{contextIsolation:true,nodeIntegration:false}});win.loadFile(path.join(__dirname,'..','www','index.html'));}
app.whenReady().then(()=>{Menu.setApplicationMenu(null);createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});