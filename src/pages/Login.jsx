import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, AlertCircle, ArrowRight, Zap } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Kembalikan pengguna ke rute yang sebelumnya dituju, base default ke /dashboard
  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Mohon masukkan alamat email Anda.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    // Simulasi penundaan jaringan singkat
    setTimeout(() => {
      const result = login(email);
      
      if (result.success) {
        navigate(from, { replace: true });
      } else {
        setError(result.message);
        setIsSubmitting(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Latar belakang dekoratif */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-100 blur-3xl opacity-50 mix-blend-multiply"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-pink-100 blur-3xl opacity-50 mix-blend-multiply"></div>
      </div>

      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl z-10 relative border border-gray-100">
        <div>
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 mb-6 shadow-inner">
            <Zap className="h-8 w-8 text-indigo-600" />
          </div>
          <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
            LauncPak Builder
          </h2>
          <p className="mt-3 text-center text-sm text-gray-500">
            Platform Pembuat Landing Page & Etalase Produk
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div className="relative border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus-within:ring-1 focus-within:ring-indigo-600 focus-within:border-indigo-600 bg-white hover:border-gray-400 transition-colors">
              <label htmlFor="email-address" className="absolute -top-2 left-2 -mt-px inline-block px-1 bg-white text-xs font-medium text-gray-900">
                Alamat Email Anda
              </label>
              <div className="flex items-center mt-2">
                <Mail className="h-5 w-5 text-gray-400 mr-2" />
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  className="block w-full border-0 p-0 text-gray-900 placeholder-gray-400 focus:ring-0 sm:text-sm bg-transparent outline-none"
                  placeholder="admin@launcpak.com"
                />
              </div>
            </div>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-4 border border-red-100 animate-in fade-in zoom-in duration-200">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Akses Ditolak</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white ${
                isSubmitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-md hover:shadow-lg transition-all duration-200'
              }`}
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                {isSubmitting ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <Lock className="h-5 w-5 text-indigo-500 group-hover:text-indigo-400 transition ease-in-out" aria-hidden="true" />
                )}
              </span>
              {isSubmitting ? 'Memverifikasi Akses...' : 'Masuk ke Dashboard'}
              {!isSubmitting && <ArrowRight className="ml-2 h-5 w-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />}
            </button>
          </div>
          
          <div className="mt-6 border-t border-gray-100 pt-6">
             <div className="flex justify-center text-xs text-gray-400">
               <span className="flex items-center">
                 <Lock className="w-3 h-3 mr-1" /> Aplikasi Beta Tertutup (Akses Terbatas)
               </span>
             </div>
          </div>
        </form>
      </div>
    </div>
  );
}
