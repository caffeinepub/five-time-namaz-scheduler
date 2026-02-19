import { useEffect, useRef } from 'react';
import type { PrayerTime, MosqueId } from '../backend';

export function useNotificationScheduler(prayerTimes: PrayerTime[], mosqueId?: MosqueId) {
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
  const lastScheduledRef = useRef<string>('');

  useEffect(() => {
    // Request notification permission automatically
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Clear existing timeouts
    timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    timeoutsRef.current = [];

    // Check if notifications are supported and permission is granted
    if (!('Notification' in window) || Notification.permission !== 'granted' || !mosqueId || !prayerTimes.length) {
      return;
    }

    // Create a unique key for this schedule to prevent unnecessary re-scheduling
    const scheduleKey = `${mosqueId}-${prayerTimes.map(p => `${p.name}:${p.time}`).join(',')}`;
    
    // Skip if we've already scheduled these exact times
    if (lastScheduledRef.current === scheduleKey) {
      return;
    }

    lastScheduledRef.current = scheduleKey;

    const now = Date.now();

    // Schedule all notifications in a single batch
    prayerTimes.forEach((prayer) => {
      const prayerTimeMs = Number(prayer.time) / 1000000; // Convert nanoseconds to milliseconds
      const notificationTime = prayerTimeMs - (10 * 60 * 1000); // 10 minutes before

      // Only schedule future notifications
      if (notificationTime > now) {
        const timeout = setTimeout(() => {
          new Notification('Prayer Time Reminder', {
            body: `${prayer.name} prayer is in 10 minutes`,
            icon: '/favicon.ico',
            tag: `prayer-${prayer.name}-${mosqueId}`,
            requireInteraction: false,
          });
        }, notificationTime - now);

        timeoutsRef.current.push(timeout);
      }
    });

    // Cleanup function to clear all timeouts
    return () => {
      timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
      timeoutsRef.current = [];
    };
  }, [prayerTimes, mosqueId]); // Only re-run when prayer times or mosque actually change
}
