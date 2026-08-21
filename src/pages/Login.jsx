import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogIn, Shield, Users, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin@senavicola.edu.co');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.includes('admin')) {
      login('admin');
    } else if (username.includes('operator')) {
      login('operator');
    } else {
      login('guest');
    }
    navigate('/dashboard');
  };

  const handleQuickLogin = (roleType) => {
    login(roleType);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 relative overflow-hidden font-sans">
      {/* Dynamic Animated background blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] aspect-square rounded-full bg-[#39A900]/10 blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] aspect-square rounded-full bg-[#39A900]/5 blur-[120px]"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative z-10 mx-4 text-white"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-tr from-[#39A900] to-[#54e005] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#39A900]/35">
            <span className="text-2xl font-black text-white">SV</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">SenaVícola Pro</h2>
          <p className="text-slate-400 text-sm mt-1">Control avícola inteligente y clasificación automatizada</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-300 font-semibold uppercase tracking-wider block mb-1.5">Usuario / Correo</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#39A900] transition-colors text-sm"
              placeholder="admin@senavicola.edu.co"
              required
            />
          </div>
          <div>
            <label className="text-xs text-slate-300 font-semibold uppercase tracking-wider block mb-1.5">Contraseña</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#39A900] transition-colors text-sm"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#39A900] hover:bg-[#2d8600] active:scale-[0.98] text-white py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#39A900]/20 mt-6"
          >
            <LogIn className="w-4 h-4" /> Ingresar al Sistema
          </button>
        </form>

        {/* Quick Access panel */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-slate-400 font-medium mb-3 uppercase tracking-wider">Acceso Rápido de Prototipo</p>
          <div className="grid grid-cols-3 gap-2">
            <button 
              onClick={() => handleQuickLogin('admin')}
              className="flex flex-col items-center gap-1.5 py-2.5 bg-white/5 border border-white/10 hover:border-[#39A900]/40 rounded-xl hover:bg-white/10 transition-all text-[11px]"
            >
              <Shield className="w-4 h-4 text-[#39A900]" />
              <span className="font-semibold text-slate-300">Admin</span>
            </button>
            <button 
              onClick={() => handleQuickLogin('operator')}
              className="flex flex-col items-center gap-1.5 py-2.5 bg-white/5 border border-white/10 hover:border-[#39A900]/40 rounded-xl hover:bg-white/10 transition-all text-[11px]"
            >
              <UserCheck className="w-4 h-4 text-sky-400" />
              <span className="font-semibold text-slate-300">Operario</span>
            </button>
            <button 
              onClick={() => handleQuickLogin('guest')}
              className="flex flex-col items-center gap-1.5 py-2.5 bg-white/5 border border-white/10 hover:border-[#39A900]/40 rounded-xl hover:bg-white/10 transition-all text-[11px]"
            >
              <Users className="w-4 h-4 text-amber-400" />
              <span className="font-semibold text-slate-300">Visitante</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
