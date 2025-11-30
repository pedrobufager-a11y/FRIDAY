const { BrowserWindow, app } = require("electron");

let win;

function createHiddenListenerWindow() {
  win = new BrowserWindow({
    show: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadURL("data:text/html;charset=utf-8," + encodeURI(`
    <html>
      <body>
        <script>
          const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
          recognition.continuous = true;
          recognition.lang = "es-ES";

          recognition.onresult = (event) => {
            const text = event.results[event.results.length - 1][0].transcript.toLowerCase();
            console.log("Escuchado:", text);

            if (text.includes("friday")) {
              require("electron").ipcRenderer.send("hotword-detected");
            }
          };

          recognition.start();
        </script>
      </body>
    </html>
  `));
}

module.exports = { createHiddenListenerWindow };
