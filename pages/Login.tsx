
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Role } from '../types';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Login = () => {
  const [activeRole, setActiveRole] = useState<Role>(Role.ADMIN);
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(activeRole);
    navigate(`/${activeRole}/dashboard`);
  };

  const gradient = activeRole === Role.ADMIN
    ? 'from-indigo-500 via-purple-500 to-pink-500'
    : 'from-cyan-500 via-teal-500 to-emerald-500';

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 bg-gradient-to-br ${gradient} font-sans`}>
      <div className="w-full max-w-md">
        <div className="bg-white/30 dark:bg-gray-800/30 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-8">
            <h2 className="text-center text-3xl font-bold font-heading text-white mb-2">Welcome Back</h2>
            <p className="text-center text-white/80 mb-8">Sign in to your {activeRole} account</p>

            <div className="flex bg-black/20 rounded-full p-1 mb-6">
              <button
                onClick={() => setActiveRole(Role.ADMIN)}
                className={`w-1/2 p-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeRole === Role.ADMIN ? 'bg-white text-gray-800 shadow-md' : 'text-white/80'}`}
              >
                Admin
              </button>
              <button
                onClick={() => setActiveRole(Role.STUDENT)}
                className={`w-1/2 p-2 rounded-full text-sm font-semibold transition-all duration-300 ${activeRole === Role.STUDENT ? 'bg-white text-gray-800 shadow-md' : 'text-white/80'}`}
              >
                Student
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <Input
                id="email"
                type="email"
                placeholder="email@example.com"
                required
                className="bg-white/20 text-white placeholder-white/60 border-white/30 focus:ring-white"
              />
              <Input
                id="password"
                type="password"
                placeholder="Password"
                required
                className="bg-white/20 text-white placeholder-white/60 border-white/30 focus:ring-white"
              />
              <Button type="submit" className="w-full bg-white text-gray-800 hover:bg-white/90 focus:ring-white">
                Login as {activeRole}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
