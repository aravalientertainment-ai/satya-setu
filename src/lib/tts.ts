'use client';

export const getVoices = (): Promise<SpeechSynthesisVoice[]> => {
  return new Promise(resolve => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length) {
      resolve(voices);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      resolve(window.speechSynthesis.getVoices());
    };
  });
};

export const findVoice = (voices: SpeechSynthesisVoice[], lang: string, nameHint?: string): SpeechSynthesisVoice | undefined => {
  // Prioritize Google voices for quality
  let foundVoices = voices.filter(voice => voice.lang.startsWith(lang));
  
  const googleVoice = foundVoices.find(voice => voice.name.includes('Google'));
  if (googleVoice) return googleVoice;
  
  if (nameHint) {
    const specificVoice = foundVoices.find(voice => voice.name.includes(nameHint));
    if (specificVoice) return specificVoice;
  }

  return foundVoices[0];
};

export const speak = (utterance: SpeechSynthesisUtterance) => {
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    window.speechSynthesis.speak(utterance);
}

export const cancel = () => {
    window.speechSynthesis.cancel();
}

export const pause = () => {
    window.speechSynthesis.pause();
}

export const resume = () => {
    window.speechSynthesis.resume();
}
