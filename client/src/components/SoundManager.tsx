import { useEffect } from "react";
import { useAudio } from "@/lib/stores/useAudio";

export function SoundManager() {
  const { setHitSound, setSuccessSound } = useAudio();

  useEffect(() => {
    const base = import.meta.env.BASE_URL;
    const hitSound = new Audio(`${base}sounds/hit.mp3`);
    const successSound = new Audio(`${base}sounds/success.mp3`);

    setHitSound(hitSound);
    setSuccessSound(successSound);
  }, [setHitSound, setSuccessSound]);

  return null;
}
