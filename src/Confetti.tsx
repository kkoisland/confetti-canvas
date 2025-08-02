// Copied from confetti-jotai (2025/08/01)
import { useEffect } from "react";
import { useAtomValue, useSetAtom } from "jotai";
import confetti from "canvas-confetti";
import {
  showAtom,
  resetAtom,
  colorsAtom,
  gravityAtom,
  numberOfPiecesAtom,
} from "./store";

export const Confetti = () => {
  const show = useAtomValue(showAtom);
  const reset = useSetAtom(resetAtom);
  const colors = useAtomValue(colorsAtom);
  const gravity = useAtomValue(gravityAtom);
  const numberOfPieces = useAtomValue(numberOfPiecesAtom);

  useEffect(() => {
  if (show) {
    confetti({
      particleCount: numberOfPieces,
      gravity,
      ...(colors.length > 0 ? { colors } : {}),
      origin: { x: 0.5, y: 0.5 },
      spread: 90,
    });

    const timeout = setTimeout(() => reset(), 5000); 
    return () => clearTimeout(timeout); 
  }
}, [show, reset]);


  return null;
};
