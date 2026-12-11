
const voiceBtn = document.getElementById('voiceSearchBtn');
const searchForm = document.getElementById('headerSearchForm');
const searchInput = document.getElementById('headerSearchInput');
const voiceStatus = document.getElementById('voiceStatus');

//check if the browser supports the Web Speech API
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

//run the voice search functionality only if the elements exist and the browser supports it
if (voiceBtn && searchForm && searchInput) {
  if (!SpeechRecognition) { //if the browser does not support the Web Speech API, disable the voice search button
    voiceBtn.disabled = true;
    voiceBtn.title = 'Voice search is not supported in this browser';
  } else { //set up voice search engine
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US'; //set the language to English
    recognition.interimResults = false; //doesnt show live typing of the recognized text

    let listening = false;

    voiceBtn.addEventListener('click', () => {
      if (listening) { //if already listening, stop the recognition
        recognition.stop();
        return;
      }
      recognition.start(); //otherwise, start the listening 
    });

    recognition.addEventListener('start', () => {
      //when the recognition starts, update the UI to indicate that it's listening
      listening = true;
      voiceBtn.textContent = 'Listening...';
      if (voiceStatus) voiceStatus.textContent = 'Listening... speak a skin or weapon name.';
    });

    recognition.addEventListener('result', (event) => {
      //when the recognition gets a result, process the spoken text
      const spokenText = event.results[0][0].transcript.replace(/\.$/, '').trim().toLowerCase();
      searchInput.value = spokenText;
      if (voiceStatus) voiceStatus.textContent = `Searching for "${spokenText}"...`;
      searchForm.submit();
    });

    recognition.addEventListener('error', (event) => {
      //handle errors that occur during the recognition process
      if (voiceStatus) {
        voiceStatus.textContent =
          event.error === 'not-allowed'
            ? 'Microphone permission denied.'
            : `Voice search error: ${event.error}`;
      }
    });

    recognition.addEventListener('end', () => {
      //when the recognition ends, reset the UI to indicate that it's no longer listening
      listening = false;
      // voiceBtn.textContent = 'Mic';
      voiceBtn.innerHTML = '<img src="/images/mic.png" width="12px" height="12px">';
    });
  }
}