// voice.js – Reconocimiento de voz
let recognition;

export function startListening(onSpeechEnd) {
    try {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.lang = "es-AR"; 
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript.toLowerCase();
            console.log("🎤 Escuchado:", text);

            if (text.includes("friday")) {
                onSpeechEnd("ACTIVATE");
            } else {
                onSpeechEnd(text);
            }
        };

        recognition.onerror = () => console.log("Error en reconocimiento");
        recognition.onend = () => setTimeout(() => recognition.start(), 1000);

        recognition.start();
        console.log("🎤 Friday escuchando...");
    } catch (e) {
        console.log("❌ Error al activar voz:", e);
    }
}
