import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="font-serif italic font-bold text-xl bg-gradient-to-r from-rose-300 via-amber-300 to-rose-300 bg-clip-text text-transparent">
              MyType
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-rose-400' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/chat" 
              className={`text-sm font-medium transition-colors ${
                isActive('/chat') ? 'text-rose-400' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Chat
            </Link>
            <Link 
              to="/video-call" 
              className={`text-sm font-medium transition-colors ${
                isActive('/video-call') ? 'text-rose-400' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Video Call
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/chat"
              className="px-4 py-2 bg-rose-500 text-white rounded-xl font-medium text-sm hover:bg-rose-600 transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden glass border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-xl text-sm font-medium ${
                isActive('/') ? 'bg-rose-500/20 text-rose-400' : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </Link>
            <Link
              to="/chat"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-xl text-sm font-medium ${
                isActive('/chat') ? 'bg-rose-500/20 text-rose-400' : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Chat
            </Link>
            <Link
              to="/video-call"
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2 rounded-xl text-sm font-medium ${
                isActive('/video-call') ? 'bg-rose-500/20 text-rose-400' : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Video Call
            </Link>
            <Link
              to="/chat"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-4 py-2 bg-rose-500 text-white rounded-xl font-medium text-sm hover:bg-rose-600 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
