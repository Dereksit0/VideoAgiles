import { interpolate, spring, Easing } from 'remotion';

export const COLORS = {
  green: '#23AA9B',
  bg: '#232F3F',
  white: '#F1FBFC',
  greenAccent: '#0EB084',
  dark: '#0d1520',
  card: '#1a2535',
  textSecondary: '#8899aa',
};

// Snappier spring configuration for energetic entries
export const springIn = (frame: number, delay: number, fps: number): number =>
  spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.8 },
  });

// Pop effect (starts at 0.5, scales to 1.1, settles at 1)
export const popIn = (frame: number, delay: number, fps: number): number => {
  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 10, stiffness: 150, mass: 0.6 },
  });
  return interpolate(progress, [0, 1], [0.5, 1]);
};

// Fast fade in
export const fadeIn = (frame: number, start: number, duration: number): number =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 1, 0.5, 1),
  });

// Aggressive slide up
export const slideUp = (frame: number, start: number, duration: number): number =>
  interpolate(frame, [start, start + duration], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1), // Overshoot bezier
  });

// Aggressive slide right
export const slideRight = (frame: number, start: number, duration: number): number =>
  interpolate(frame, [start, start + duration], [-80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

// Beat pulse (bounces slightly every X frames to simulate rhythm)
export const beatPulse = (frame: number, beatInterval = 15): number => {
  const cycle = frame % beatInterval;
  return interpolate(cycle, [0, 3, beatInterval - 1], [1.05, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.1, 0.9, 0.2, 1),
  });
};
