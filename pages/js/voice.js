
const voiceBtn = document.getElementById("voiceBtn");
const voiceLanguage = document.getElementById("voiceLanguage");
const voiceStatus = document.getElementById("voiceStatus");
const voiceInput = document.getElementById("userInput");

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (
    voiceBtn &&
    voiceLanguage &&
    voiceStatus &&
    voiceInput &&
    SpeechRecognition
) {
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    let isListening = false;

    voiceBtn.addEventListener("click", () => {
        if (isListening) return;

        recognition.lang = voiceLanguage.value;

        voiceStatus.textContent = "Listening...";
        voiceBtn.classList.add("listening");

        try {
            recognition.start();
            isListening = true;
        } catch (error) {
            voiceStatus.textContent = "Please try again.";
            voiceBtn.classList.remove("listening");
            isListening = false;
        }
    });

    recognition.onresult = (event) => {
        const transcript =
            event.results[0][0].transcript;

        voiceInput.value = transcript;
        voiceStatus.textContent = "Voice captured!";
    };

    recognition.onend = () => {
        isListening = false;
        voiceBtn.classList.remove("listening");

        if (voiceStatus.textContent === "Listening...") {
            voiceStatus.textContent = "Ready to speak";
        }
    };

    recognition.onerror = (event) => {
        isListening = false;
        voiceBtn.classList.remove("listening");

        voiceStatus.textContent =
            "Voice error: " + event.error;
    };

} else if (!SpeechRecognition) {
    voiceStatus.textContent =
        "Voice recognition is not supported in this browser.";

    if (voiceBtn) {
        voiceBtn.disabled = true;
    }
}
