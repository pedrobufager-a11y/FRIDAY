const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { autoUpdater } = require("electron-updater");
require("dotenv").config();

const OpenAI = require("openai");
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

function createWindow() {
    const win = new BrowserWindow({
        width: 1100,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            nodeIntegration: false,
            contextIsolation: true
        },
        icon: path.join(__dirname, "icon.ico")
    });

    win.loadFile("index.html");

    // Abrir DevTools si querés:
    // win.webContents.openDevTools();

    // AUTO-ACTUALIZADOR
    autoUpdater.checkForUpdatesAndNotify();
}

// EVENTOS
app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});

// 🔥 OpenAI (ChatGPT)
ipcMain.handle("send-message", async (event, userText) => {
    try {
        const completion = await client.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: "Sos FRIDAY, un asistente educado, amable y en español." },
                { role: "user", content: userText }
            ]
        });

        return completion.choices[0].message.content;

    } catch (err) {
        console.log("❌ ERROR OPENAI:", err);
        return "Error al conectar con OpenAI.";
    }
});
