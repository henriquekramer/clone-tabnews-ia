"use client";

import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";

// Carrega o react-confetti em um chunk separado, fora do bundle inicial,
// para não atrasar a hidratação da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getPrefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function subscribeToResize(callback) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getWindowWidth() {
  return window.innerWidth;
}

function getWindowHeight() {
  return window.innerHeight;
}

// No servidor não há janela: não renderiza o confete até a hidratação.
function getServerSnapshot() {
  return null;
}

export default function Confetti() {
  const [done, setDone] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getPrefersReducedMotion,
    getServerSnapshot,
  );

  if (done || prefersReducedMotion !== false) return null;

  return <ConfettiCanvas onComplete={() => setDone(true)} />;
}

// Componente separado para que o listener de resize só exista enquanto a
// animação estiver na tela: ao terminar, ele é desmontado e o listener sai.
function ConfettiCanvas({ onComplete }) {
  const width = useSyncExternalStore(subscribeToResize, getWindowWidth, getServerSnapshot);
  const height = useSyncExternalStore(subscribeToResize, getWindowHeight, getServerSnapshot);

  if (width === null || height === null) return null;

  return (
    <ReactConfetti
      width={width}
      height={height}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed", pointerEvents: "none" }}
      onConfettiComplete={onComplete}
    />
  );
}
