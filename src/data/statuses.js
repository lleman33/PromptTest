export const Status = {
  COMPLETE: 'Complete',
  RUNNING: 'Running',
  NEW: 'New',
  SUSPENDED: 'Suspended',
  READY: 'Ready',
};

export const StatusColor = {
  [Status.COMPLETE]: '#4caf50',   // green
  [Status.RUNNING]: '#2196f3',    // blue
  [Status.NEW]: '#9c27b0',        // purple
  [Status.SUSPENDED]: '#ff9800',  // orange
  [Status.READY]: '#00bcd4',      // teal
};
