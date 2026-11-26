export type ShaderCanvasProps = {
  intensity?: number;
  interactive?: boolean;
  onReady?: () => void;
};

export type CinematicBackdropProps = {
  intensity?: number;
  /** When false, only the static CSS gradient is shown (reduced motion, low data). */
  enabled: boolean;
};
