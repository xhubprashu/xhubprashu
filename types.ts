export enum TimerMode {
  FOCUS = 'FOCUS',
  BREAK = 'BREAK'
}

export interface TimerState {
  timeLeft: number;
  isActive: boolean;
  mode: TimerMode;
}

export const TIMER_CONSTANTS = {
  FOCUS_DURATION: 25 * 60, // 25 minutes in seconds
  BREAK_DURATION: 5 * 60,  // 5 minutes in seconds
};