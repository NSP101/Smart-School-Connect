import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-20 h-20 bg-primary-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <GraduationCap size={36} className="text-primary" />
        </div>
        <h1 className="text-7xl font-black text-primary mb-2">404</h1>
        <h2 className="text-xl font-bold text-slate-700 mb-2">Page Not Found</h2>
        <p className="text-slate-400 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/login" className="bg-primary text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary-600 transition-colors">
          Go to Login
        </Link>
      </div>
    </div>
  );
}
