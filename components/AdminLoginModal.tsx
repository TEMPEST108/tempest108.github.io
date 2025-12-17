
import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { X, Lock, Key, Mail } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useData();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(false);
    
    const success = await login(email, password);
    
    if (success) {
      setPassword('');
      setEmail('');
      onClose();
    } else {
      setError(true);
    }
    setIsLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-forge-dark border-2 border-forge-metal p-6 w-full max-w-sm rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.8)] relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-white">
          <X className="w-5 h-5" />
        </button>
        
        <div className="flex flex-col items-center mb-6">
          <div className="p-3 bg-forge-metal/30 rounded-full mb-4 border border-forge-magma/50">
            <Lock className="w-8 h-8 text-forge-magma" />
          </div>
          <h2 className="text-xl font-serif font-bold text-white">Security Clearance</h2>
          <p className="text-xs font-mono text-gray-500 mt-1">RESTRICTED ACCESS_ LEVEL 5</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative mb-3">
              <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-forge-black border border-gray-700 py-2 pl-10 pr-4 text-white font-mono text-sm focus:border-forge-magma focus:outline-none focus:ring-1 focus:ring-forge-magma"
                placeholder="Operative Email"
                autoFocus
              />
            </div>
            <div className="relative">
              <Key className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-forge-black border border-gray-700 py-2 pl-10 pr-4 text-white font-mono text-sm focus:border-forge-magma focus:outline-none focus:ring-1 focus:ring-forge-magma"
                placeholder="Access Code"
              />
            </div>
            {error && (
              <p className="text-red-500 text-xs font-mono mt-2 animate-pulse">
                ACCESS DENIED. INVALID CREDENTIALS.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-forge-magma hover:bg-orange-600 text-white font-mono font-bold py-2 px-4 rounded-sm transition-colors border border-orange-500 ${isLoading ? 'opacity-50 cursor-wait' : ''}`}
          >
            {isLoading ? 'AUTHENTICATING...' : 'AUTHENTICATE'}
          </button>
        </form>
      </div>
    </div>
  );
};
