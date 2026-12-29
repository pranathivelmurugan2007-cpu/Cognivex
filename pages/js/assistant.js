
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

function sendMessage() {

    const question = userInput.value.trim();

    if (question === "") {
        alert("Please enter your question!");
        return;
    }

    addMessage(question, "user");

    userInput.value = "";

    setTimeout(() => {

        const reply = getBotReply(question);

        addMessage(reply, "bot");

    }, 500);
}

function getBotReply(question) {

    const q = question.toLowerCase();
    const selectedLanguage = document.getElementById("voiceLanguage").value;
    const isTamil = selectedLanguage === "ta-IN";
    // Tamil keyword support
    if (
    q.includes("வணக்கம்") ||
    q.includes("ஹலோ")
    ) {
    if (isTamil) {
        return "வணக்கம்! காக்னிவெக்ஸ் உதவியாளருக்கு வரவேற்கிறோம். கல்வி உதவித்தொகை பற்றிய உங்கள் கேள்வியை கேளுங்கள்.";
    } else {
        return "Hello! Welcome to Cognivex. How can I help you with scholarships today?";
    }
    }

    if (
    q.includes("ஆவணங்கள்") ||
    q.includes("சான்றிதழ்") ||
    q.includes("documents") ||
    q.includes("document") ||
    q.includes("certificate")
) {
    if (isTamil) {
        return "உதவித்தொகைக்கு ஆதார் அட்டை, வருமானச் சான்றிதழ், முந்தைய ஆண்டு மதிப்பெண் சான்றிதழ், வங்கி கணக்கு புத்தகம் மற்றும் கல்லூரி சான்றிதழ் தேவைப்படலாம். அதிகாரப்பூர்வ அறிவிப்பை சரிபார்க்கவும்.";
    } else {
        return "Common scholarship documents may include Aadhaar Card, Income Certificate, Previous Year Marksheet, Bank Passbook and College Bonafide Certificate. Please check the official notification for exact requirements.";
    }
}
    if (/\b(hello|hi|hey)\b/.test(q)) {
    if (isTamil) {
        return "வணக்கம்! காக்னிவெக்ஸ் உதவியாளருக்கு வரவேற்கிறோம். கல்வி உதவித்தொகை பற்றிய உங்கள் கேள்வியை கேளுங்கள்.";
    } else {
        return "Hello! Welcome to Cognivex. I can guide you with scholarship applications, eligibility, documents and application status. What would you like to know?";
    }
    }
    // Scholarship eligibility
    if (
    q.includes("eligibility") ||
    q.includes("eligible") ||
    q.includes("தகுதி") ||
    q.includes("எலிஜிபிலிட்டி") ||
    q.includes("ஸ்காலர்ஷிப்")
) {
    if (isTamil) {
        return "உதவித்தொகைக்கான தகுதி குடும்ப வருமானம், கல்வி மதிப்பெண்கள், படிப்பு மற்றும் பிற நிபந்தனைகளைப் பொறுத்தது. அதிகாரப்பூர்வ அறிவிப்பை சரிபார்க்கவும்.";
    } else {
        return "Scholarship eligibility depends on family income, academic marks, course and other conditions. Please check the official scholarship notification.";
    }
}
    else if (
    q.includes("status") ||
    q.includes("track") ||
    q.includes("நிலை") ||
    q.includes("ஸ்டேட்டஸ்")
) {
    if (isTamil) {
        return "உங்கள் உதவித்தொகை விண்ணப்பத்தின் நிலையை அறிய அதிகாரப்பூர்வ இணையதளத்திற்குச் செல்லவும். உங்கள் கணக்கில் உள்நுழைந்து Application Status பகுதியைத் திறந்து சமீபத்திய தகவலைச் சரிபார்க்கவும்.";
    } else {
        return "To check your scholarship application status, visit the official portal. Log in to your account, open the Application Status section and check the latest update.";
    }
}

    else if (
    q.includes("apply") ||
    q.includes("application process") ||
    q.includes("how to apply") ||
    q.includes("விண்ணப்பம்") ||
    q.includes("விண்ணப்பிக்க") ||
    q.includes("விண்ணப்பிப்பது") ||
    q.includes("அப்ளை")
    ) {
    if (isTamil) {
        return "உதவித்தொகைக்கு விண்ணப்பிக்க முதலில் அதிகாரப்பூர்வ இணையதளத்திற்குச் செல்லவும். பதிவு செய்து உள்நுழையவும். தகுதியை சரிபார்த்து, விண்ணப்பத்தை நிரப்பி, தேவையான ஆவணங்களை பதிவேற்றவும். சமர்ப்பிப்பதற்கு முன் அனைத்து விவரங்களையும் சரிபார்க்கவும்.";
    } else {
        return "To apply for a scholarship, visit the official portal. Register or log in, check your eligibility, fill in the application form and upload the required documents. Review all details before submitting.";
    }
    }
    else if (
    q.includes("eligibility") ||
    q.includes("eligible") ||
    q.includes("qualification") ||
    q.includes("தகுதி") ||
    q.includes("தகுதியான")
) {
    if (isTamil) {
        return "உதவித்தொகைக்கான தகுதி குடும்ப வருமானம், கல்வி மதிப்பெண்கள், படிப்பு மற்றும் பிற நிபந்தனைகளைப் பொறுத்தது. அதிகாரப்பூர்வ அறிவிப்பை சரிபார்க்கவும்.";
    } else {
        return "Scholarship eligibility depends on family income, academic marks, course and other conditions. Please check the official scholarship notification.";
    }
}

    else if (
    q.includes("document") ||
    q.includes("certificate") ||
    q.includes("required papers") ||
    q.includes("ஆவணங்கள்") ||
    q.includes("சான்றிதழ்") ||
    q.includes("என்னென்ன ஆவணங்கள்")
) {
    if (isTamil) {
        return "உதவித்தொகைக்கு ஆதார் அட்டை, வருமானச் சான்றிதழ், முந்தைய ஆண்டு மதிப்பெண் சான்றிதழ், வங்கி கணக்கு புத்தகம் மற்றும் கல்லூரி சான்றிதழ் தேவைப்படலாம். சரியான ஆவணங்களுக்கு அதிகாரப்பூர்வ அறிவிப்பை சரிபார்க்கவும்.";
    } else {
        return "Common scholarship documents may include Aadhaar Card, Income Certificate, Previous Year Marksheet, Bank Passbook and College Bonafide Certificate. Please check the official notification for exact requirements.";
    }
}

    else if (
    q.includes("income") ||
    q.includes("family income") ||
    q.includes("வருமானம்") ||
    q.includes("வருமானச் சான்றிதழ்")
) {
    if (isTamil) {
        return "வருமானச் சான்றிதழ் என்பது உங்கள் குடும்பத்தின் ஆண்டு வருமானத்தை உறுதிப்படுத்தும் ஆவணமாகும். சில உதவித்தொகை திட்டங்களுக்கு இது தேவைப்படலாம். உங்கள் திட்டத்தின் அதிகாரப்பூர்வ விதிமுறைகளை சரிபார்க்கவும்.";
    } else {
        return "An Income Certificate is a document that confirms your family's annual income. Some scholarship schemes may require it. Please check your scheme's official guidelines.";
    }
}

   else if (
    q.includes("aadhaar") ||
    q.includes("aadhar") ||
    q.includes("ஆதார்")
) {
    if (isTamil) {
        return "ஆதார் அட்டை சில உதவித்தொகை திட்டங்களில் அடையாளச் சரிபார்ப்புக்குத் தேவைப்படலாம். உங்கள் திட்டத்தின் அதிகாரப்பூர்வ ஆவணப் பட்டியலை சரிபார்க்கவும்.";
    } else {
        return "Aadhaar may be required for identity verification in some scholarship applications. Please check the official document requirements for your scheme.";
    }
}

    else if (
    q.includes("bank") ||
    q.includes("account") ||
    q.includes("வங்கி") ||
    q.includes("கணக்கு")
) {
    if (isTamil) {
        return "சில உதவித்தொகை திட்டங்களில் பணம் பெறுவதற்கு மாணவரின் வங்கி கணக்கு விவரங்கள் தேவைப்படலாம். வங்கி கணக்கு சரியாக செயல்பாட்டில் உள்ளதா என்பதை உறுதிப்படுத்தி, அதிகாரப்பூர்வ விதிமுறைகளை சரிபார்க்கவும்.";
    } else {
        return "Some scholarship schemes require student bank account details for benefit transfer. Make sure the account is active and check the official scheme guidelines.";
    }
}
  else if (
    q.includes("deadline") ||
    q.includes("last date") ||
    q.includes("date") ||
    q.includes("கடைசி தேதி") ||
    q.includes("இறுதி தேதி")
) {
    if (isTamil) {
        return "ஒவ்வொரு உதவித்தொகை திட்டத்திற்கும் கடைசி தேதி மாறுபடும். சமீபத்திய தேதியை அறிய அதிகாரப்பூர்வ உதவித்தொகை இணையதளத்தை சரிபார்க்கவும்.";
    } else {
        return "Scholarship deadlines vary by scheme and academic year. Please check the official scholarship portal for the latest application deadline.";
    }
}

   else if (
    q.includes("renewal") ||
    q.includes("renew") ||
    q.includes("புதுப்பித்தல்") ||
    q.includes("புதுப்பிக்க")
) {
    if (isTamil) {
        return "உதவித்தொகையை புதுப்பிக்க அதிகாரப்பூர்வ இணையதளத்தில் உள்நுழைந்து Renewal பகுதியைத் தேர்ந்தெடுக்கவும். முந்தைய விண்ணப்ப விவரங்கள் மற்றும் கல்வி ஆவணங்களைத் தயாராக வைத்திருக்கவும். திட்டத்தின் புதுப்பிப்பு விதிமுறைகளை சரிபார்க்கவும்.";
    } else {
        return "To renew your scholarship, log in to the official portal and select the Renewal section. Keep your previous application details and academic documents ready. Check the scheme's renewal guidelines.";
    }
}

    else if (
    q.includes("thank") ||
    q.includes("நன்றி")
) {
    if (isTamil) {
        return "மிக்க நன்றி! காக்னிவெக்ஸ் உதவியாளரைப் பயன்படுத்தியதற்கு மகிழ்ச்சி. உங்கள் கல்வி உதவித்தொகை தொடர்பான தகவல்களை அதிகாரப்பூர்வ இணையதளத்தில் சரிபார்க்கவும்.";
    } else {
        return "You're welcome! Thank you for using Cognivex. Please verify scholarship information through the official portal.";
    }
}

   else if (
    q.includes("help") ||
    q.includes("எனக்கு உதவி") ||
    q.includes("உதவி செய்யுங்கள்")
) {
    if (isTamil) {
        return "உதவித்தொகை தகுதி, விண்ணப்பிக்கும் முறை, தேவையான ஆவணங்கள், கடைசி தேதி, புதுப்பித்தல் மற்றும் விண்ணப்ப நிலை பற்றி நான் உதவ முடியும். உங்கள் கேள்வியைக் கேளுங்கள்!";
    } else {
        return "I can help you understand scholarship eligibility, application process, required documents, deadlines, renewal and application status. Ask me your question!";
    }
}if (isTamil) {
    return "மன்னிக்கவும், உங்கள் கேள்வி எனக்குப் புரியவில்லை. உதவித்தொகை தகுதி, விண்ணப்பம், ஆவணங்கள் அல்லது விண்ணப்ப நிலை பற்றி கேளுங்கள்.";
} else {
    return "Sorry, I couldn't understand your question. Please ask about scholarship eligibility, application process, documents or application status.";
}
    
}


function addMessage(message, type) {

    const div = document.createElement("div");

    div.className = "message " + type;
    div.textContent = message;

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Speak chatbot replies
    if (type === "bot" && "speechSynthesis" in window) {

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(message);

        const selectedLanguage = document.getElementById("voiceLanguage").value;

        speech.lang = selectedLanguage;
        speech.rate = 0.9;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
