export interface FocusableElement {
  id: string;
  name: string;
  up: string;
  down: string;
  left: string;
  right: string;
}

export interface LogEntry {
  id: string;
  time: string;
  message: string;
  type: 'key' | 'trigger' | 'status' | 'error';
  rawCode?: string;
}
