
const voiceBtn = document.getElementById('voiceSearchBtn');
const searchForm = document.getElementById('headerSearchForm');
const searchInput = document.getElementById('headerSearchInput');
const voiceStatus = document.getElementById('voiceStatus');

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (voiceBtn && searchForm && searchInput) {
  if (!SpeechRecognition) {
    voiceBtn.disabled = true;
    voiceBtn.title = 'Voice search is not supported in this browser';
  } else {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    let listening = false;

    voiceBtn.addEventListener('click', () => {
      if (listening) {
        recognition.stop();
        return;
      }
      recognition.start();
    });

    recognition.addEventListener('start', () => {
      listening = true;
      voiceBtn.textContent = 'Listening...';
      if (voiceStatus) voiceStatus.textContent = 'Listening... speak a skin or weapon name.';
    });

    recognition.addEventListener('result', (event) => {
      const spokenText = event.results[0][0].transcript.replace(/\.$/, '').trim();
      searchInput.value = spokenText;
      if (voiceStatus) voiceStatus.textContent = `Searching for "${spokenText}"...`;
      searchForm.submit();
    });

    recognition.addEventListener('error', (event) => {
      if (voiceStatus) {
        voiceStatus.textContent =
          event.error === 'not-allowed'
            ? 'Microphone permission denied.'
            : `Voice search error: ${event.error}`;
      }
    });

    recognition.addEventListener('end', () => {
      listening = false;
      voiceBtn.textContent = 'Mic';
    });
  }
}