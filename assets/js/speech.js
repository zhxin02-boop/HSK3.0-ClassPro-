(() => {
  'use strict';
  const { text } = window.CP;
  let speaking, clipIndex, audio, utterance, watchdog;
  const synthesis = window.speechSynthesis;
  const audioNote = document.getElementById('audio-note') || document.createElement('span');
  function stopAudio() {
    clearTimeout(watchdog);
    if (utterance) {
      utterance.onend = utterance.onerror = null;
      utterance = null;
      synthesis.cancel();
    }
    if (audio) {
      audio.onended = audio.onerror = null;
      audio.pause();
      audio = null;
    }
    speaking?.setAttribute('aria-pressed', 'false');
    audioNote.textContent = '';
  }
  function playClip() {
    stopAudio();
    speaking.setAttribute('aria-pressed', 'true');
    if(!Number.isInteger(clipIndex)) {
      stopAudio();
      audioNote.textContent = text('暂无可用的普通话语音。','No Mandarin voice available.','Нет доступного китайского голоса.');
      return;
    }
    const clip = audio = new Audio('assets/home/voice/' + (clipIndex + 1) + '.mp3');
    clip.onended = stopAudio;
    function failed() {
      if (audio !== clip) return;
      stopAudio();
      audioNote.textContent = text('音频未能播放，请重试。', 'Audio unavailable. Try again.', 'Повторите попытку.');
    }
    clip.onerror = failed;
    clip.play().catch(failed);
  }
  function say(button, word, index) {
    const cancel = speaking === button && (audio || utterance);
    stopAudio();
    if (cancel) return;
    speaking = button;
    const number = CP.voices?.[word];
    clipIndex = number ? number-1 : index;
    if (!synthesis || !window.SpeechSynthesisUtterance) return playClip();
    const voices = synthesis.getVoices();
    const voice = voices.find(v => /^zh[-_]CN/i.test(v.lang)) ||
      voices.find(v => /^(cmn|zh[-_]Hans)/i.test(v.lang));
    if (voices.length && !voice) return playClip();
    const speech = utterance = new SpeechSynthesisUtterance(word);
    speech.lang = 'zh-CN';
    if (voice) speech.voice = voice;
    speech.rate = .88;
    speech.onstart = () => { clearTimeout(watchdog); watchdog = setTimeout(stopAudio, 15000); };
    speech.onend = stopAudio;
    speech.onerror = playClip;
    speaking.setAttribute('aria-pressed', 'true');
    watchdog = setTimeout(playClip, 1700);
    try { synthesis.speak(speech); } catch { playClip(); }
  }

  Object.assign(window.CP, {say, stopAudio});
  document.addEventListener('classpro:lang', stopAudio);
  window.addEventListener('pagehide', stopAudio);
})();
