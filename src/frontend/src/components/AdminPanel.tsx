import { useState, useEffect } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useSetPrayerTime, useAddAnnouncement, useGetAllPrayerTimes, useGetAnnouncements } from '../hooks/useQueries';
import { Shield, Save, Clock, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';
import BismillahHeader from './BismillahHeader';

export default function AdminPanel() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const [mosqueId, setMosqueId] = useState<bigint>(BigInt(1));
  
  const { data: prayerTimes } = useGetAllPrayerTimes(mosqueId);
  const { data: announcements } = useGetAnnouncements(mosqueId);
  
  const setPrayerTime = useSetPrayerTime();
  const addAnnouncement = useAddAnnouncement();

  const [prayerTimesForm, setPrayerTimesForm] = useState({
    Fajr: '',
    Dhuhr: '',
    Asr: '',
    Maghrib: '',
    Isha: '',
  });

  const [announcementText, setAnnouncementText] = useState('');

  useEffect(() => {
    if (prayerTimes) {
      const times: Record<string, string> = {};
      prayerTimes.forEach((prayer) => {
        const date = new Date(Number(prayer.time) / 1000000);
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        times[prayer.name] = `${hours}:${minutes}`;
      });
      setPrayerTimesForm((prev) => ({ ...prev, ...times }));
    }
  }, [prayerTimes]);

  const handleSavePrayerTimes = async () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      for (const [name, timeStr] of Object.entries(prayerTimesForm)) {
        if (timeStr) {
          const [hours, minutes] = timeStr.split(':').map(Number);
          const prayerDate = new Date(today);
          prayerDate.setHours(hours, minutes, 0, 0);
          const nanoTime = BigInt(prayerDate.getTime()) * BigInt(1000000);
          
          await setPrayerTime.mutateAsync({ mosqueId, name, time: nanoTime });
        }
      }
      toast.success('Prayer times updated successfully!');
    } catch (error) {
      toast.error('Failed to update prayer times. Make sure you are authorized as imam for this mosque.');
    }
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim()) return;

    try {
      await addAnnouncement.mutateAsync({ mosqueId, message: announcementText });
      toast.success('Announcement added successfully!');
      setAnnouncementText('');
    } catch (error) {
      toast.error('Failed to add announcement. Make sure you are authorized as imam for this mosque.');
    }
  };

  if (!identity) {
    return (
      <div className="max-w-2xl mx-auto">
        <BismillahHeader />
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50 text-center">
          <Shield className="w-16 h-16 mx-auto mb-4 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Imam Admin Panel</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Please log in with Internet Identity to access the imam admin panel.
          </p>
          <button
            onClick={login}
            disabled={loginStatus === 'logging-in'}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg font-semibold hover:from-emerald-600 hover:to-sky-600 transition-all disabled:opacity-50"
          >
            {loginStatus === 'logging-in' ? 'Logging in...' : 'Login as Imam'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <BismillahHeader />
      
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-3xl font-bold text-emerald-800 dark:text-emerald-300">Imam Admin Panel</h2>
        </div>
        
        <div className="mb-6 p-4 bg-sky-50 dark:bg-sky-900/20 rounded-lg border border-sky-200 dark:border-sky-800">
          <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
            <strong>Principal ID:</strong> {identity.getPrincipal().toString()}
          </p>
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Mosque ID
            </label>
            <input
              type="text"
              value={mosqueId.toString()}
              onChange={(e) => {
                try {
                  setMosqueId(BigInt(e.target.value));
                } catch (err) {
                  // Invalid input, ignore
                }
              }}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              placeholder="1"
            />
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
              Enter the ID of the mosque you manage
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Prayer Times Section */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Prayer Times
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(prayerTimesForm).map(([name, time]) => (
                <div key={name}>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {name}
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setPrayerTimesForm({ ...prayerTimesForm, [name]: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={handleSavePrayerTimes}
              disabled={setPrayerTime.isPending}
              className="mt-4 px-6 py-3 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg font-semibold hover:from-emerald-600 hover:to-sky-600 transition-all disabled:opacity-50 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {setPrayerTime.isPending ? 'Saving...' : 'Save Prayer Times'}
            </button>
          </div>

          {/* Announcements Section */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Add Announcement
            </h3>
            <form onSubmit={handleAddAnnouncement} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Announcement Message
                </label>
                <textarea
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="Enter announcement for your mosque..."
                />
              </div>
              <button
                type="submit"
                disabled={addAnnouncement.isPending}
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg font-semibold hover:from-emerald-600 hover:to-sky-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {addAnnouncement.isPending ? 'Adding...' : 'Add Announcement'}
              </button>
            </form>

            {/* Display Recent Announcements */}
            {announcements && announcements.length > 0 && (
              <div className="mt-6">
                <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3">Recent Announcements</h4>
                <div className="space-y-2">
                  {announcements.slice(0, 5).map((announcement, index) => (
                    <div key={index} className="p-3 bg-slate-50 dark:bg-slate-700 rounded-lg">
                      <p className="text-sm text-slate-700 dark:text-slate-300">{announcement.message}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                        {new Date(Number(announcement.timestamp) / 1000000).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
