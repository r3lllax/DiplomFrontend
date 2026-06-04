// composables/useAudio.js
export function useAudio() {
  const audio = new Audio();
  audio.preload = 'metadata';

  const onTimeUpdate = (callback) => {
    audio.addEventListener('timeupdate', () => callback(audio.currentTime));
  };
  const onLoadedMetadata = (callback) => {
    audio.addEventListener('loadedmetadata', () => callback(audio.duration));
  };
  const onEnded = (callback) => {
    audio.addEventListener('ended', callback);
  };
  const play = () => audio.play();
  const pause = () => audio.pause();
  const setVolume = (vol) => { audio.volume = vol; };
  const setCurrentTime = (time) => { audio.currentTime = time; };

  return { audio, play, pause, setVolume, setCurrentTime, onTimeUpdate, onLoadedMetadata, onEnded };
}