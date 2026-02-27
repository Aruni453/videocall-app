import { Link } from 'react-router-dom';
import { Video, Phone, MessageCircle, Heart, Sparkles, ArrowRight, Play } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#121216] to-[#0a0a0a]" />

        {/* Animated Lines */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-32 bg-gradient-to-b from-transparent via-rose-400/20 to-transparent"
            style={{
              left: `${10 + i * 12}%`,
              top: "30%",
              animation: `float-vertical ${3 + i * 0.5}s ease-in-out infinite ${i * 0.2}s`,
              transform: `translateY(${Math.sin(Date.now() / 1000 + i) * 20}px)`,
            }}
          />
        ))}

        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-rose-500/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-zinc-300 mb-8">
            <Sparkles className="w-4 h-4 text-rose-400" />
            <span>Find your perfect match with AI-powered connections</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-zinc-200 to-white bg-clip-text text-transparent">
              Connect with
            </span>
            <br />
            <span className="bg-gradient-to-r from-rose-400 via-amber-400 to-violet-400 bg-clip-text text-transparent">
              Your Soulmate
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Experience the future of dating with crystal-clear video calls, instant messaging,
            and smart matching algorithms that bring you closer to your perfect match.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/chat"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-rose-500 to-amber-500 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-rose-500/25 transition-all duration-300 transform hover:scale-105"
            >
              <Heart className="w-5 h-5" />
              Start Matching
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="group inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all duration-300">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {[
              {
                icon: <Video className="h-5 w-5" />,
                label: "HD Video",
                color: "from-rose-400 to-rose-600",
              },
              {
                icon: <Phone className="h-5 w-5" />,
                label: "Voice Call",
                color: "from-amber-400 to-amber-600",
              },
              {
                icon: <MessageCircle className="h-5 w-5" />,
                label: "Live Chat",
                color: "from-violet-400 to-violet-600",
              },
              {
                icon: <Heart className="h-5 w-5" />,
                label: "Smart Match",
                color: "from-pink-400 to-pink-600",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                <div className={`inline-flex p-2 rounded-xl bg-gradient-to-r ${feature.color} mb-3`}>
                  {feature.icon}
                </div>
                <p className="text-sm font-medium text-white">{feature.label}</p>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                value: "2M+",
                label: "Active Connections",
                color: "text-rose-300",
              },
              {
                value: "500K+",
                label: "Video Dates Weekly",
                color: "text-amber-300",
              },
              {
                value: "98%",
                label: "Satisfaction Rate",
                color: "text-violet-300",
              },
              {
                value: "<2s",
                label: "Match Response Time",
                color: "text-emerald-300",
              },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className={`text-2xl sm:text-3xl font-bold ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm text-zinc-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
