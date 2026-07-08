import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, User, AlertCircle, ShieldCheck } from 'lucide-react'

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Redirect to admin dashboard if already logged in
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/admin/check-auth');
        const data = await res.json();
        if (res.ok && data.authenticated) {
          navigate('/admin');
        }
      } catch (err) {
        console.error('Auth verification error:', err);
      }
    };
    checkAuth();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        navigate('/admin');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      console.error('Login request error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-border">
        
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto text-2xl mb-3 border border-white/10">
            <Lock size={20} />
          </div>
          <h3 className="text-xl font-bold font-display text-white">RWP Staff Portal</h3>
          <p className="text-xs text-white/70 mt-1">Provide administrative keys to manage leads</p>
        </div>

        {/* Body */}
        <div className="p-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-xs flex items-center gap-1.5 mb-4">
              <AlertCircle size={14} className="flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-primary-dark">Administrative User</label>
              <div className="relative">
                <input 
                  type="text" 
                  required
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full border border-border rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-primary bg-slate-50 focus:bg-white"
                />
                <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-primary-dark">Security Password</label>
              <div className="relative">
                <input 
                  type="password" 
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-border rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-primary bg-slate-50 focus:bg-white"
                />
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#091D37] hover:bg-[#091D37]/90 disabled:opacity-50 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 uppercase text-xs tracking-wider shadow-lg btn-hover-effect"
            >
              {loading ? 'Verifying credentials...' : 'Login Securely'}
            </button>
          </form>
          
          <div className="text-[10px] text-text-muted text-center flex items-center justify-center gap-1 mt-6">
            <ShieldCheck size={12} className="text-[#38A169]" /> Secured administrative session connection.
          </div>
        </div>

      </div>
    </div>
  );
}
