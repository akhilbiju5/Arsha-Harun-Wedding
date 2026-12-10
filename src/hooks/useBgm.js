import { useCallback, useEffect, useRef, useState } from "react";

const TARGET_VOLUME = 0.5; // 0 to 1 — overall loudness
const FADE_IN_MS = 3000;   // when the music starts
const FADE_OUT_MS = 1500;  // when the person mutes it
const LOOP_EDGE_S = 2.5;   // soft fade at the end of the song and at the start of the next loop
const TICK_MS = 50;

// Looping background music with soft fades.
// Pauses when the browser tab is hidden and resumes when it comes back.
export default function useBgm(src) {
  const audioRef = useRef(null);
  const timerRef = useRef(null);
  const level = useRef(0);        // current fade level, 0 to 1
  const levelTarget = useRef(0);  // where the fade is heading
  const wantPlaying = useRef(false);
  const [playing, setPlaying] = useState(false);

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const applyVolume = () => {
    const audio = audioRef.current;
    if (!audio) return;
    let edge = 1;
    const d = audio.duration;
    if (Number.isFinite(d) && d > LOOP_EDGE_S * 3) {
      edge = Math.min(1, audio.currentTime / LOOP_EDGE_S, (d - audio.currentTime) / LOOP_EDGE_S);
      edge = Math.max(0, edge);
    }
    audio.volume = Math.min(1, Math.max(0, TARGET_VOLUME * level.current * edge));
  };

  const startTimer = () => {
    if (timerRef.current) return;
    timerRef.current = setInterval(() => {
      const audio = audioRef.current;
      if (!audio) { stopTimer(); return; }

      if (level.current < levelTarget.current) {
        level.current = Math.min(levelTarget.current, level.current + TICK_MS / FADE_IN_MS);
      } else if (level.current > levelTarget.current) {
        level.current = Math.max(levelTarget.current, level.current - TICK_MS / FADE_OUT_MS);
      }
      applyVolume();

      if (levelTarget.current === 0 && level.current === 0) {
        audio.pause();
        stopTimer();
      }
    }, TICK_MS);
  };

  useEffect(() => {
    if (!src) return undefined;
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;
    return () => {
      stopTimer();
      audio.pause();
      audioRef.current = null;
    };
  }, [src]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        audio.pause();
        stopTimer();
        if (!wantPlaying.current) level.current = 0;
      } else if (wantPlaying.current) {
        audio.play().then(startTimer).catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Must be called from a click/tap handler, otherwise browsers block it.
  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    wantPlaying.current = true;
    levelTarget.current = 1;
    audio
      .play()
      .then(() => {
        setPlaying(true);
        startTimer();
      })
      .catch(() => {
        wantPlaying.current = false;
        setPlaying(false);
      });
  }, []);

  const pause = useCallback(() => {
    if (!audioRef.current) return;
    wantPlaying.current = false;
    levelTarget.current = 0;
    setPlaying(false);
    startTimer(); // fades down, then pauses by itself
  }, []);

  const toggle = useCallback(() => {
    if (wantPlaying.current) pause();
    else play();
  }, [play, pause]);

  return { available: Boolean(src), playing, play, toggle };
}