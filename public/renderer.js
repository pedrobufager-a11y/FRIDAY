const msgBox = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");

function addMessage(text, isBot = false) {
    const div = document.createElement("div");
    div.className = "message " + (isBot ? "bot" : "user");
    div.textContent = text;
    messages.appendChild(div);
}

sendBtn.addEventListener("click", () => {
    const text = msgBox.value.trim();
    if (text === "") return;

    addMessage(text, false);

    window.electronAPI.sendMessage(text).then(respuesta => {
        addMessage(respuesta, true);
    });

    msgBox.value = "";
});

import { startListening } from "./voice.js";

startListening((text) => {
    if (text === "ACTIVATE") {
        addMessage("🔥 Te escucho señor", true);
        return;
    }

    // Enviar texto hablado al FRIDAY
    window.electronAPI.sendMessage(text).then(respuesta => {
        addMessage(respuesta, true);
    });
});
