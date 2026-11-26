import { useEffect, useState } from 'react';

function formatManilaTime(date: Date, timeZone: string): { display: string; iso: string } {
  const display = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  return {
    display,
    iso: date.toISOString(),
  };
}

/**
 * Displays the current time in Asia/Manila (UTC+8) and syncs updates
 * cleanly to the start of each minute without running a 1-second ticker.
 */
export function useManilaTime(timeZone: string) {
  const [now, setNow] = useState(() => formatManilaTime(new Date(), timeZone));

  useEffect(() => {
    let timeoutId: number | undefined;

    const scheduleNextTick = () => {
      const current = new Date();
      setNow(formatManilaTime(current, timeZone));
      const msUntilNextMinute =
        (60 - current.getSeconds()) * 1000 - current.getMilliseconds() + 50;
      timeoutId = window.setTimeout(scheduleNextTick, Math.max(msUntilNextMinute, 1000));
    };

    scheduleNextTick();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        window.clearTimeout(timeoutId);
        scheduleNextTick();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [timeZone]);

  return now;
}
