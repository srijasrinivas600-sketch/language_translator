async function translateText() {

    const inputText = document.getElementById("inputText").value;

    const sourceLang = document.getElementById("sourceLang").value;

    const targetLang = document.getElementById("targetLang").value;

    if(inputText.trim() === "") {

        alert("Please enter text");

        return;
    }

    try {

        const url =
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(inputText)}&langpair=${sourceLang}|${targetLang}`;

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("outputText").value =
        data.responseData.translatedText;

    }

    catch(error) {

        console.log(error);

        alert("Translation Failed");

    }

}

function copyText() {

    const outputText =
    document.getElementById("outputText");

    navigator.clipboard.writeText(outputText.value);

    alert("Copied Successfully!");

}

function speakText() {

    const text =
    document.getElementById("outputText").value;

    const speech =
    new SpeechSynthesisUtterance(text);

    window.speechSynthesis.speak(speech);

}