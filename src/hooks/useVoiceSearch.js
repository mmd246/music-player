// Voice search uses the browser's speech recognition when it exists.
export function useVoiceSearch(onResult) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  function start() {
    const recognition = new Recognition();
    recognition.onresult = (event) => onResult(event.results[0][0].transcript);
    recognition.start();
  }

  return { isSupported: Boolean(Recognition), start };
}
