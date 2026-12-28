"use client";

import { useEffect, useRef, useState } from "react";

const MAX_SECONDS = 180;
// MP4/AAC primero: es el que también reproduce el iPhone.
const FORMATS = ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg"];

type Clip = { file: File; url: string };

/** Graba una nota de voz con el micrófono. Queda en `clip` para oírla antes de enviarla. */
export function useVoiceRecorder() {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [clip, setClip] = useState<Clip | null>(null);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const keep = useRef(true);
  const starting = useRef(false);
  const cancels = useRef(0);

  const stop = (save = true) => {
    keep.current = save;
    if (!save) cancels.current++;
    if (recorder.current?.state === "recording") recorder.current.stop();
  };

  async function start() {
    if (starting.current || recording) return;
    starting.current = true;
    setError("");
    const before = cancels.current;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Se cerró el chat mientras el navegador pedía permiso: no se graba.
      if (cancels.current !== before) return stream.getTracks().forEach((t) => t.stop());
      const type = FORMATS.find((t) => MediaRecorder.isTypeSupported(t));
      const rec = new MediaRecorder(stream, { ...(type ? { mimeType: type } : {}), audioBitsPerSecond: 64_000 });
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop()); // apaga el micrófono
        setRecording(false);
        if (!keep.current) return;
        const mime = (rec.mimeType || "audio/webm").split(";")[0];
        const file = new File(chunks, "nota-de-voz", { type: mime });
        setClip({ file, url: URL.createObjectURL(file) });
      };
      recorder.current = rec;
      keep.current = true;
      setClip(null);
      setSeconds(0);
      rec.start();
      setRecording(true);
    } catch {
      setError("No pudimos usar el micrófono. Revisa el permiso del navegador.");
    } finally {
      starting.current = false;
    }
  }

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);
  useEffect(() => {
    if (seconds >= MAX_SECONDS) stop();
  }, [seconds]);
  // Al salir del chat no debe quedar el micrófono encendido.
  useEffect(() => () => stop(false), []);
  useEffect(() => () => { if (clip) URL.revokeObjectURL(clip.url); }, [clip]);

  return { recording, seconds, clip, error, start, stop, discard: () => setClip(null) };
}

type Voice = ReturnType<typeof useVoiceRecorder>;

export function VoiceButton({ voice }: { voice: Voice }) {
  return (
    <button
      type="button"
      onClick={() => (voice.recording ? voice.stop() : void voice.start())}
      aria-label={voice.recording ? "Detener la grabación" : "Grabar mensaje de voz"}
      title={voice.recording ? "Detener" : "Grabar mensaje de voz"}
      className={`rounded-lg p-2 ${voice.recording ? "bg-red-600 text-white" : "text-ash hover:text-ink"}`}
    >
      {voice.recording ? (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <rect x="6" y="6" width="12" height="12" rx="2" />
        </svg>
      ) : (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
        </svg>
      )}
    </button>
  );
}

/** Lo que se ve encima del cuadro de texto mientras se graba y antes de enviar. */
export function VoiceStatus({ voice }: { voice: Voice }) {
  const clock = `${Math.floor(voice.seconds / 60)}:${String(voice.seconds % 60).padStart(2, "0")}`;
  return (
    <>
      {voice.error && <p className="mb-1.5 text-sm text-red-600">{voice.error}</p>}
      {voice.recording && (
        <p className="mb-1.5 flex items-center gap-2 text-sm">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-600" aria-hidden />
          <span role="status">Grabando {clock} de 3:00</span>
          <button type="button" onClick={() => voice.stop(false)} className="ml-auto text-red-600 underline">
            cancelar
          </button>
        </p>
      )}
      {voice.clip && (
        <div className="mb-1.5 flex items-center gap-2 text-sm">
          <audio controls src={voice.clip.url} aria-label="Escuchar antes de enviar" className="h-10 min-w-0 flex-1" />
          <button type="button" onClick={voice.discard} className="text-red-600 underline">
            quitar
          </button>
        </div>
      )}
    </>
  );
}
