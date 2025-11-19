import React, { useState } from 'react';
import { User, Lock, Mail, ChevronLeft } from 'lucide-react';

interface AuthProps {
  onLogin: () => void;
}

type AuthView = 'login' | 'signup' | 'forgot';

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [view, setView] = useState<AuthView>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleAuthAction = (e: React.FormEvent) => {
    e.preventDefault();
    switch (view) {
      case 'login':
        // Mock login: any email/password works for demo
        if (email && password) {
          onLogin();
        } else {
          alert('Please enter email and password.');
        }
        break;
      case 'signup':
        if (password !== confirmPassword) {
          alert("Passwords don't match!");
          return;
        }
        alert('Mock Action: Sign up successful! You can now log in.');
        setView('login');
        break;
      case 'forgot':
         if (email) {
            alert(`Mock Action: A password reset link has been sent to ${email}.`);
            setView('login');
         } else {
            alert('Please enter your email address.');
         }
        break;
    }
  };

  const renderTitle = () => {
    switch (view) {
      case 'signup': return 'Create Admin Account';
      case 'forgot': return 'Reset Password';
      case 'login':
      default: return 'Admin Login';
    }
  };
  
  const renderSubmitButton = () => {
     switch (view) {
      case 'signup': return 'Sign Up';
      case 'forgot': return 'Send Reset Link';
      case 'login':
      default: return 'Login';
    }
  }

  return (
    <div className="relative min-h-screen bg-gray-900 flex flex-col justify-center items-center p-4 overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 -left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob"></div>
      <div aria-hidden="true" className="absolute top-1/4 -right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob [animation-delay:2s]"></div>
      <div aria-hidden="true" className="absolute -bottom-1/4 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob [animation-delay:4s]"></div>
      
      <div className="relative z-10 max-w-md w-full mx-auto">
        <div className="flex justify-center items-center mb-6">
            <div className="flex items-center justify-center h-12 w-12 bg-gray-700 rounded-lg shadow-inner">
                <span className="text-2xl font-bold text-cyan-400 tracking-tighter">OFI</span>
            </div>
          <h1 className="text-3xl font-bold ml-4 text-white">OFI</h1>
        </div>

        <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-center text-white mb-6">{renderTitle()}</h2>
          
          <form onSubmit={handleAuthAction} className="space-y-6">
             {view !== 'login' && (
                <button type="button" onClick={() => setView('login')} className="flex items-center text-sm text-cyan-400 hover:text-cyan-300 mb-4">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Back to Login
                </button>
            )}

            <div className="relative">
                <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
            </div>
            
            {view !== 'forgot' && (
              <div className="relative">
                  <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
              </div>
            )}
            
            {view === 'signup' && (
                <div className="relative">
                    <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                </div>
            )}
            
            <button type="submit" className="w-full py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-800">
              {renderSubmitButton()}
            </button>
          </form>

          {view === 'login' && (
             <div className="text-center text-sm text-gray-400 mt-6 space-y-2">
                <p>
                    Don't have an account?{' '}
                    <button onClick={() => setView('signup')} className="font-medium text-cyan-400 hover:underline">
                        Sign Up
                    </button>
                </p>
                 <p>
                    <button onClick={() => setView('forgot')} className="font-medium text-cyan-400 hover:underline">
                        Forgot Password?
                    </button>
                </p>
             </div>
          )}
        </div>
      </div>
      <p className="absolute bottom-4 text-sm text-gray-600">Developed by Kunlex</p>
    </div>
  );
};

export default Auth;