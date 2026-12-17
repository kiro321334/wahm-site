"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Icon from "@/components/ui/Icon";

export default function VideoCard({ src, poster, label, ratio = "16/9" }) {
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [size, setSize] = useState(null);
  const box = useRef(null);
  const vid = useRef(null);
  const inView = useRef(false);
  const userPaused = useRef(false);
  const wantSound = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.6 }
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) {
      vid.current?.pause();
      return;
    }
    if (!active) {
      setActive(true);
      return;
    }
    const v = vid.current;
    if (!v || !v.paused || userPaused.current) return;
    v.muted = !wantSound.current;
    v.play().catch(() => setLoading(false));
  }, [visible, active]);

  const start = () => {
    wantSound.current = true;
    inView.current = true;
    setVisible(true);
    setActive(true);
    setLoading(true);
  };

  const pauseOthers = (e) => {
    if (e.currentTarget.muted) return;
    document.querySelectorAll("video").forEach((v) => {
      if (v !== e.currentTarget) v.pause();
    });
  };

  return (
    <div
      ref={box}
      style={{ aspectRatio: size || ratio }}
      className="relative w-full self-start overflow-hidden rounded-2xl border border-line bg-black"
    >
      {!active ? (
        <button type="button" onClick={start} aria-label={`Play ${label}`} className="group absolute inset-0">
          <Image
            src={poster}
            alt={label}
            fill
            loading="lazy"
            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
            onLoad={(e) => {
              const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
              setSize(`${w} / ${h}`);
            }}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-violet text-white transition group-hover:scale-110">
            <Icon n="play" size={20} fill />
          </span>
        </button>
      ) : (
        <video
          ref={vid}
          src={src}
          poster={poster}
          controls
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onLoadedMetadata={(e) => {
            const { videoWidth: w, videoHeight: h } = e.currentTarget;
            if (w && h) setSize(`${w} / ${h}`);
          }}
          onWaiting={() => setLoading(true)}
          onPlaying={() => setLoading(false)}
          onPlay={(e) => {
            userPaused.current = false;
            pauseOthers(e);
          }}
          onPause={() => {
            setLoading(false);
            if (inView.current) userPaused.current = true;
          }}
          onVolumeChange={(e) => {
            if (!e.currentTarget.paused) pauseOthers(e);
          }}
          onError={() => setLoading(false)}
          className="h-full w-full object-cover"
        />
      )}
      {loading && (
        <span role="status" aria-label="Loading video" className="pointer-events-none absolute inset-0 grid place-items-center bg-black/40">
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/25 border-t-violet" />
        </span>
      )}
    </div>
  );
}
