import { useEffect, useRef, useState } from 'react';
import type { ReproduintProps } from './Types/ReproduintProps';

const Reproduint = (props: ReproduintProps) => {
  const [volume, setVolume] = useState(50);
  const internalAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioRef = props.audioRef ?? internalAudioRef;

  useEffect(() => {
    const audio = audioRef.current;
    if (audio === null) {
      return;
    }

    audio.volume = volume / 100;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio === null) {
      return;
    }

    if (props.isPlaying === true && props.audioUrl) {
      void audio.play();
    } else {
      audio.pause();
    }
  }, [props.isPlaying, props.audioUrl]);

  function stop() {
    const audio = audioRef.current;
    if (audio !== null) {
      audio.pause();
      audio.currentTime = 0;
    }
    props.stop();
  }

  function baixarVolum() {
    if (volume > 0) {
      setVolume(volume - 1);
    }
  }

  function pujarVolum() {
    if (volume < 100) {
      setVolume(volume + 1);
    }
  }

  return (
    <section>
      <h1>REPRODUCTOR</h1>
      <div>
        <span>Volum: {volume}</span>{' '}
        <button type="button" onClick={baixarVolum}>-</button>
        <button type="button" onClick={pujarVolum}>+</button>
      </div>
      <p>{props.playingTrackTitle ?? 'no song is playing'}</p>
      {props.playingTrackTitle !== null && (
        <button type="button" onClick={stop}>Stop</button>
      )}
      {props.audioUrl && (
        <audio ref={audioRef} src={props.audioUrl} controls />
      )}
    </section>
  );
};

export default Reproduint;