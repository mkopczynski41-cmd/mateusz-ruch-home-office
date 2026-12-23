import { useCallback, useEffect, useState } from "react";
import { playGentleChime } from "../utils/sound";

export interface UseTimersParams {
  breakIntervalMin: 45 | 60;
  initialActiveBreakSec: number;
  soundEnabled: boolean;
  onEyeRestCompleted: () => void;
}

export function useTimers({
  breakIntervalMin,
  initialActiveBreakSec,
  soundEnabled,
  onEyeRestCompleted,
}: UseTimersParams) {
  // 1) Timer przypomnienia o mikroprzerwie (45 lub 60 min)
  const [workSecondsLeft, setWorkSecondsLeft] = useState(breakIntervalMin * 60);
  const [workTimerRunning, setWorkTimerRunning] = useState(false);
  const [breakDue, setBreakDue] = useState(false);

  // 2) Timer aktywnej mikroprzerwy (2–5 min)
  const [activeBreakSecondsLeft, setActiveBreakSecondsLeft] = useState(
    initialActiveBreakSec
  );
  const [activeBreakRunning, setActiveBreakRunning] = useState(false);
  const [activeBreakFinished, setActiveBreakFinished] = useState(false);

  // 3) Timer zasady 20-20-20 (20 min pracy -> 20 s patrzenia w dal)
  const [eyePhase, setEyePhase] = useState<"work" | "rest">("work");
  const [eyeSecondsLeft, setEyeSecondsLeft] = useState(20 * 60);
  const [eyeRunning, setEyeRunning] = useState(false);
  const [eyeBannerMessage, setEyeBannerMessage] = useState<string | null>(null);

  // Synchronizuj długość przypomnienia po zmianie interwału (gdy timer nie działa)
  useEffect(() => {
    if (!workTimerRunning && !breakDue) {
      setWorkSecondsLeft(breakIntervalMin * 60);
    }
  }, [breakIntervalMin, workTimerRunning, breakDue]);

  // Odliczanie przypomnienia mikroprzerwy
  useEffect(() => {
    if (!workTimerRunning) return;
    const id = window.setInterval(() => {
      setWorkSecondsLeft((prev) => {
        if (prev <= 1) {
          setWorkTimerRunning(false);
          setBreakDue(true);
          playGentleChime(soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [workTimerRunning, soundEnabled]);

  // Odliczanie aktywnej mikroprzerwy
  useEffect(() => {
    if (!activeBreakRunning) return;
    const id = window.setInterval(() => {
      setActiveBreakSecondsLeft((prev) => {
        if (prev <= 1) {
          setActiveBreakRunning(false);
          setActiveBreakFinished(true);
          playGentleChime(soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeBreakRunning, soundEnabled]);

  // Odliczanie 20-20-20 dla oczu
  useEffect(() => {
    if (!eyeRunning) return;
    const id = window.setInterval(() => {
      setEyeSecondsLeft((prev) => {
        if (prev <= 1) {
          playGentleChime(soundEnabled);
          if (eyePhase === "work") {
            setEyePhase("rest");
            setEyeBannerMessage(
              "Czas na 20 sekund! Oderwij wzrok od ekranu i popatrz w dal (min. 6 m)."
            );
            return 20;
          } else {
            setEyePhase("work");
            setEyeBannerMessage(
              "Świetnie — oczy odpoczęły. Kolejne 20 minut spokojnej pracy."
            );
            onEyeRestCompleted();
            return 20 * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [eyeRunning, eyePhase, soundEnabled, onEyeRestCompleted]);

  const toggleWorkTimer = useCallback(() => {
    setBreakDue(false);
    setWorkSecondsLeft((prev) => (prev <= 0 ? breakIntervalMin * 60 : prev));
    setWorkTimerRunning((prev) => !prev);
  }, [breakIntervalMin]);

  const resetWorkTimer = useCallback(
    (minutes?: number) => {
      const targetMin = minutes ?? breakIntervalMin;
      setWorkTimerRunning(false);
      setBreakDue(false);
      setWorkSecondsLeft(targetMin * 60);
    },
    [breakIntervalMin]
  );

  const startActiveBreak = useCallback((durationSec: number) => {
    setBreakDue(false);
    setWorkTimerRunning(false);
    setActiveBreakFinished(false);
    setActiveBreakSecondsLeft(durationSec);
    setActiveBreakRunning(true);
  }, []);

  const toggleActiveBreak = useCallback(() => {
    setActiveBreakFinished(false);
    setActiveBreakRunning((prev) => !prev);
  }, []);

  const resetActiveBreak = useCallback((durationSec: number) => {
    setActiveBreakRunning(false);
    setActiveBreakFinished(false);
    setActiveBreakSecondsLeft(durationSec);
  }, []);

  const toggleEyeTimer = useCallback(() => {
    setEyeRunning((prev) => !prev);
  }, []);

  const startEyeRestNow = useCallback(() => {
    setEyePhase("rest");
    setEyeSecondsLeft(20);
    setEyeRunning(true);
    setEyeBannerMessage(
      "Spójrz przez okno lub na odległą ścianę przez 20 sekund i mrugaj spokojnie."
    );
  }, []);

  const resetEyeTimer = useCallback(() => {
    setEyeRunning(false);
    setEyePhase("work");
    setEyeSecondsLeft(20 * 60);
    setEyeBannerMessage(null);
  }, []);

  return {
    workSecondsLeft,
    workTimerRunning,
    breakDue,
    toggleWorkTimer,
    resetWorkTimer,

    activeBreakSecondsLeft,
    activeBreakRunning,
    activeBreakFinished,
    startActiveBreak,
    toggleActiveBreak,
    resetActiveBreak,

    eyePhase,
    eyeSecondsLeft,
    eyeRunning,
    eyeBannerMessage,
    toggleEyeTimer,
    startEyeRestNow,
    resetEyeTimer,
  };
}

export function formatMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
