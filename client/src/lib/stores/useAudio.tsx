import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AudioState {
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  isMuted: boolean;
  isMusicMuted: boolean;

  setHitSound: (sound: HTMLAudioElement) => void;
  setSuccessSound: (sound: HTMLAudioElement) => void;

  toggleMute: () => void;
  toggleMusicMute: () => void;
  playBackgroundMusic: () => void;
  playHit: () => void;
  playSuccess: () => void;
}

export const useAudio = create<AudioState>()(
  persist(
    (set, get) => ({
      backgroundMusic: null,
      hitSound: null,
      successSound: null,
      isMuted: false,
      isMusicMuted: false,

      setHitSound: (sound) => set({ hitSound: sound }),
      setSuccessSound: (sound) => set({ successSound: sound }),

      toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
      toggleMusicMute: () => {
        const isMusicMuted = !get().isMusicMuted;
        set({ isMusicMuted });
        if (isMusicMuted) {
          get().backgroundMusic?.pause();
        } else {
          get().playBackgroundMusic();
        }
      },

      playBackgroundMusic: () => {
        if (get().isMusicMuted) return;

        let { backgroundMusic } = get();
        if (!backgroundMusic) {
          const base = import.meta.env.BASE_URL;
          backgroundMusic = new Audio(`${base}sounds/background.mp3`);
          backgroundMusic.loop = true;
          backgroundMusic.volume = 0.3;
          backgroundMusic.preload = "auto";
          set({ backgroundMusic });
        }

        if (!backgroundMusic.paused) return;
        backgroundMusic.play().catch((error) => {
          console.warn("Background music playback failed:", error);
        });
      },

      playHit: () => {
        const { hitSound, isMuted } = get();
        if (!hitSound || isMuted) return;
        const clone = hitSound.cloneNode() as HTMLAudioElement;
        clone.volume = 0.3;
        clone.play().catch(() => {});
      },

      playSuccess: () => {
        const { successSound, isMuted } = get();
        if (!successSound || isMuted) return;
        successSound.currentTime = 0;
        successSound.play().catch(() => {});
      },
    }),
    {
      name: "bit-nibbler-audio",
      partialize: (state) => ({
        isMuted: state.isMuted,
        isMusicMuted: state.isMusicMuted,
      }),
    }
  )
);
