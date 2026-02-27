import { Link } from 'react-router-dom';
import { Twitter, MessageCircle, Github, Linkedin, Heart, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-serif italic font-bold text-xl bg-gradient-to-r from-rose-300 via-amber-300 to-rose-300 bg-clip-text text-transparent">
                MyType
              </span>
            </div>
            <p className="text-zinc-400 mb-6 max-w-md">
              Connect with your soulmate through crystal-clear video calls, instant messaging,
              and AI-powered matching that brings you closer to true love.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Twitter, label: "Twitter", color: "hover:text-sky-400" },
                {
                  icon: MessageCircle,
                  label: "Discord",
                  color: "hover:text-indigo-400",
                },
                { icon: Github, label: "GitHub", color: "hover:text-zinc-300" },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  color: "hover:text-blue-400",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className={`p-2 bg-white/5 border border-white/10 rounded-xl text-zinc-400 ${social.color} transition-colors`}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["About", "Blog", "Safety", "Help"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-zinc-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-zinc-400">
                <Mail className="w-4 h-4" />
                <span>hello@mytype.com</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-400">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-400">
                <MapPin className="w-4 h-4" />
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-zinc-400 text-sm">
            © 2024 MyType. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-zinc-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-zinc-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
