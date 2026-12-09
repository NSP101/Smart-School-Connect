import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success('Reset link sent! (Demo only)');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
            <GraduationCap size={16} className="text-white" />
          </div>
          <span className="font-bold text-slate-800">Smart School Connect</span>
        </div>

        {!sent ? (
          <>
            <h1 className="text-2xl font-bold text-slate-800 mb-1">Forgot Password?</h1>
            <p className="text-slate-400 text-sm mb-7">Enter your email and we'll send you a reset link.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
                </div>
              </div>
              <button type="submit" className="w-full bg-primary text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-600 transition-colors">
                Send Reset Link
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Email Sent!</h2>
            <p className="text-slate-400 text-sm">A password reset link has been sent to <strong>{email}</strong>.</p>
            <p className="text-slate-400 text-xs mt-2">(This is a demo — no actual email is sent)</p>
          </div>
        )}

        <Link to="/login" className="flex items-center gap-2 text-sm text-primary font-medium mt-6 hover:underline">
          <ArrowLeft size={14} /> Back to Login
        </Link>
      </div>
    </div>
  );
}
