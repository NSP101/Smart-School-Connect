import { useState } from 'react';
import { Save, User, Bell, Shield } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';
import { useAuth } from '../../hooks/useAuth';
import { toast } from 'sonner';

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title="Account Settings" subtitle="Manage your profile and preferences" />
      <div className="bg-white rounded-2xl shadow-card border border-slate-100 p-6">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-8 rounded-xl bg-primary-50 flex items-center justify-center"><User size={16} className="text-primary" /></div>
          <h3 className="font-semibold text-slate-800">Profile Settings</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} type="email" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 block mb-1.5">New Password</label>
            <input type="password" placeholder="Leave blank to keep current" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary" />
          </div>
          <button onClick={() => toast.success('Settings saved!')} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600">
            <Save size={14} /> Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
