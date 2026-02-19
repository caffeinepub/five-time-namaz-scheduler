import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useInitializeSuperAdmin, useAddMosque, useAssignImam, useApproveMosque } from '../hooks/useQueries';
import { Crown, Save, Plus, Shield } from 'lucide-react';
import { toast } from 'sonner';
import BismillahHeader from './BismillahHeader';

export default function SuperAdminPanel() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const initializeSuperAdmin = useInitializeSuperAdmin();
  const addMosque = useAddMosque();
  const assignImam = useAssignImam();
  const approveMosque = useApproveMosque();

  const [mosqueForm, setMosqueForm] = useState({
    name: '',
    city: '',
    address: '',
    latitude: '',
    longitude: '',
  });

  const [imamForm, setImamForm] = useState({
    mosqueId: '',
    imamPrincipal: '',
  });

  const [approveMosqueId, setApproveMosqueId] = useState('');

  const handleInitializeSuperAdmin = async () => {
    try {
      await initializeSuperAdmin.mutateAsync();
      toast.success('Super admin initialized successfully!');
    } catch (error) {
      toast.error('Failed to initialize super admin. You may already be initialized or not authorized.');
    }
  };

  const handleAddMosque = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const mosqueId = await addMosque.mutateAsync({
        name: mosqueForm.name,
        city: mosqueForm.city,
        address: mosqueForm.address,
        latitude: parseFloat(mosqueForm.latitude),
        longitude: parseFloat(mosqueForm.longitude),
      });
      toast.success(`Mosque added successfully! ID: ${mosqueId}`);
      setMosqueForm({ name: '', city: '', address: '', latitude: '', longitude: '' });
    } catch (error) {
      toast.error('Failed to add mosque. Make sure you are authorized as super admin.');
    }
  };

  const handleAssignImam = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await assignImam.mutateAsync({
        mosqueId: BigInt(imamForm.mosqueId),
        imamPrincipal: imamForm.imamPrincipal,
      });
      toast.success('Imam assigned successfully!');
      setImamForm({ mosqueId: '', imamPrincipal: '' });
    } catch (error) {
      toast.error('Failed to assign imam. Check the mosque ID and principal format.');
    }
  };

  const handleApproveMosque = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await approveMosque.mutateAsync(BigInt(approveMosqueId));
      toast.success('Mosque approved successfully!');
      setApproveMosqueId('');
    } catch (error) {
      toast.error('Failed to approve mosque. Check the mosque ID.');
    }
  };

  if (!identity) {
    return (
      <div className="max-w-2xl mx-auto">
        <BismillahHeader />
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-emerald-200/50 dark:border-emerald-800/50 text-center">
          <Crown className="w-16 h-16 mx-auto mb-4 text-yellow-600 dark:text-yellow-400" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Super Admin Panel</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Please log in with Internet Identity to access the super admin panel.
          </p>
          <button
            onClick={login}
            disabled={loginStatus === 'logging-in'}
            className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all disabled:opacity-50"
          >
            {loginStatus === 'logging-in' ? 'Logging in...' : 'Login as Super Admin'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <BismillahHeader />
      
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-yellow-200/50 dark:border-yellow-800/50">
        <div className="flex items-center gap-3 mb-6">
          <Crown className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
          <h2 className="text-3xl font-bold text-yellow-800 dark:text-yellow-300">Super Admin Panel</h2>
        </div>
        
        <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            <strong>Principal ID:</strong> {identity.getPrincipal().toString()}
          </p>
          <button
            onClick={handleInitializeSuperAdmin}
            disabled={initializeSuperAdmin.isPending}
            className="mt-3 px-4 py-2 bg-yellow-600 text-white rounded-lg text-sm hover:bg-yellow-700 transition-colors disabled:opacity-50"
          >
            {initializeSuperAdmin.isPending ? 'Initializing...' : 'Initialize as Super Admin (First Time Only)'}
          </button>
        </div>

        <div className="space-y-8">
          {/* Add Mosque Section */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Mosque
            </h3>
            <form onSubmit={handleAddMosque} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Mosque Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={mosqueForm.name}
                    onChange={(e) => setMosqueForm({ ...mosqueForm, name: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Al-Noor Masjid"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={mosqueForm.city}
                    onChange={(e) => setMosqueForm({ ...mosqueForm, city: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="Hyderabad"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Address *
                </label>
                <input
                  type="text"
                  required
                  value={mosqueForm.address}
                  onChange={(e) => setMosqueForm({ ...mosqueForm, address: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="123 Main Street"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Latitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={mosqueForm.latitude}
                    onChange={(e) => setMosqueForm({ ...mosqueForm, latitude: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="17.3850"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Longitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={mosqueForm.longitude}
                    onChange={(e) => setMosqueForm({ ...mosqueForm, longitude: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                    placeholder="78.4867"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={addMosque.isPending}
                className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {addMosque.isPending ? 'Adding...' : 'Add Mosque'}
              </button>
            </form>
          </div>

          {/* Assign Imam Section */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Assign Imam to Mosque
            </h3>
            <form onSubmit={handleAssignImam} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Mosque ID *
                </label>
                <input
                  type="text"
                  required
                  value={imamForm.mosqueId}
                  onChange={(e) => setImamForm({ ...imamForm, mosqueId: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="1"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Imam Principal ID *
                </label>
                <input
                  type="text"
                  required
                  value={imamForm.imamPrincipal}
                  onChange={(e) => setImamForm({ ...imamForm, imamPrincipal: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="xxxxx-xxxxx-xxxxx-xxxxx-xxx"
                />
              </div>
              <button
                type="submit"
                disabled={assignImam.isPending}
                className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {assignImam.isPending ? 'Assigning...' : 'Assign Imam'}
              </button>
            </form>
          </div>

          {/* Approve Mosque Section */}
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-4">Approve Mosque</h3>
            <form onSubmit={handleApproveMosque} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Mosque ID *
                </label>
                <input
                  type="text"
                  required
                  value={approveMosqueId}
                  onChange={(e) => setApproveMosqueId(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="1"
                />
              </div>
              <button
                type="submit"
                disabled={approveMosque.isPending}
                className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {approveMosque.isPending ? 'Approving...' : 'Approve Mosque'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
