"use client";
import { useRef, useState } from "react";

// Plays a lecture part hosted as a base64 text file (GitHub Pages upload
// route here accepts text files only). Fetches on first tap, decodes to a
// Blob, then hands it to the native audio controls. Works on Android
// Chrome (Opus in Ogg); the zip keeps MP3 copies as fallback.
export default function AudioPart({ src }) {
  const audioRef = useRef(null);
  const [state, setState] = useState("idle"); // idle | loading | ready | error

  async function load() {
    if (state === "loading" || state === "ready") return;
    setState("loading");
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(res.status);
      const b64 = (await res.text()).trim();
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(
        new Blob([bytes], { type: "audio/ogg; codecs=opus" })
      );
      audioRef.current.src = url;
      setState("ready");
      audioRef.current.play();
    } catch {
      setState("error");
    }
  }

  return (
    <>
      {state !== "ready" && (
        <button type="button" className="audio-load" onClick={load} disabled={state === "loading"}>
          {state === "loading" ? "⏳ بيتحمّل…" : state === "error" ? "⚠️ حصلت مشكلة، دوس تاني" : "▶️ شغّل الجزء"}
        </button>
      )}
      <audio ref={audioRef} controls preload="none" style={{ display: state === "ready" ? "block" : "none" }} />
    </>
  );
}
