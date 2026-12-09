import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { UserRole } from '../../types';
import { toast } from 'sonner';

const roles: { value: UserRole; label: string; color: string; desc: string }[] = [
  { value: 'student', label: 'Student', color: 'border-primary bg-primary-50 text-primary', desc: 'View grades & attendance' },
  { value: 'parent', label: 'Parent', color: 'border-accent bg-accent-500/10 text-accent-500', desc: 'Monitor your child' },
  { value: 'teacher', label: 'Teacher', color: 'border-secondary-500 bg-secondary-500/10 text-secondary-500', desc: 'Manage classes' },
  { value: 'admin', label: 'Admin', color: 'border-warning bg-amber-50 text-amber-700', desc: 'School management' },
];

const demoCredentials: Record<UserRole, { email: string; password: string }> = {
  student: { email: 'arjun.kumar@student.gvis.edu', password: 'demo123' },
  parent: { email: 'rajesh.kumar@email.com', password: 'demo123' },
  teacher: { email: 'priya.sharma@gvis.edu', password: 'demo123' },
  admin: { email: 'admin@gvis.edu', password: 'demo123' },
};

export default function Login() {
  const [role, setRole] = useState<UserRole>('student');
  const [email, setEmail] = useState(demoCredentials.student.email);
  const [password, setPassword] = useState('demo123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (r: UserRole) => {
    setRole(r);
    setEmail(demoCredentials[r].email);
    setPassword('demo123');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await login(email, password, role);
    setLoading(false);
    if (success) {
      toast.success(`Welcome! Logged in as ${role}`);
      navigate(`/${role}/dashboard`);
    } else {
      toast.error('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-secondary-500/5 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-0 shadow-2xl rounded-3xl overflow-hidden">
        {/* Left Panel */}
        <div className="hidden lg:flex flex-col bg-gradient-to-br from-primary to-secondary-500 p-10 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="absolute rounded-full border border-white/30"
                style={{ width: `${80 + i * 60}px`, height: `${80 + i * 60}px`, top: `${10 + i * 8}%`, left: `${-20 + i * 5}%` }} />
            ))}
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <GraduationCap size={22} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-lg leading-tight">Smart School</p>
                <p className="text-white/70 text-xs">Connect</p>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4 leading-tight">Green Valley International School</h2>
              <p className="text-white/80 text-base mb-8">Connecting Schools, Parents, Teachers and Students — all in one place.</p>
              <div className="space-y-4">
                {['Digital Rank Cards & Report Downloads', 'Real-time Attendance Tracking', 'Teacher Feedback & Insights', 'Parent-Teacher Communication', 'AI-Powered Academic Analytics'].map(f => (
                  <div key={f} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs">✓</span>
                    </div>
                    <span className="text-sm text-white/90">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-white/40 text-xs mt-8">Academic Year 2026–27</p>
          </div>
        </div>

        {/* Right Panel */}
        <div className="bg-white p-8 md:p-10 flex flex-col justify-center">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm">Smart School Connect</p>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-slate-800 mb-1">Welcome back</h1>
          <p className="text-slate-400 text-sm mb-7">Sign in to your account to continue</p>

          {/* Role selector */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Select Your Role</p>
            <div className="grid grid-cols-2 gap-2">
              {roles.map(r => (
                <button key={r.value} onClick={() => handleRoleSelect(r.value)}
                  className={`flex flex-col items-start p-3 rounded-xl border-2 transition-all text-left ${role === r.value ? r.color : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}>
                  <span className="text-sm font-semibold">{r.label}</span>
                  <span className="text-xs opacity-70">{r.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
                <button type="button" onClick={() => setShowPassword(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-slate-500">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-primary font-medium hover:underline">Forgot password?</Link>
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary-600 transition-colors disabled:opacity-60 shadow-sm shadow-primary/30">
              {loading ? <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <><span>Sign In</span><ArrowRight size={16} /></>}
            </button>
          </form>

          <div className="mt-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <p className="text-xs font-semibold text-slate-500 mb-2">Demo Access — use any password</p>
            <p className="text-xs text-slate-400">Select a role above and click <strong>Sign In</strong>. All credentials are pre-filled.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
