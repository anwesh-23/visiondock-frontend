export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 border-b border-dock-border relative z-10"
         style={{ background: 'rgba(13,17,23,0.9)', backdropFilter: 'blur(12px)' }}>

      {/* Left: brand */}
      <div className="flex items-center gap-3">
        {/* Animated logo icon */}
        <div className="relative w-8 h-8">
          <div className="absolute inset-0 rounded-sm border border-dock-cyan opacity-60 ring-pulse" />
          <div className="absolute inset-1 rounded-sm border border-dock-cyan opacity-40 ring-pulse"
               style={{ animationDelay: '0.3s' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-dock-cyan"
                 style={{ boxShadow: '0 0 8px #00d4ff' }} />
          </div>
        </div>

        <span className="font-orbitron font-black text-xl tracking-widest glow-cyan"
              style={{ color: '#00d4ff' }}>
          VISION<span className="text-white">DOCK</span>
        </span>
      </div>

      {/* Right: status indicator */}
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-dock-green ring-pulse"
             style={{ boxShadow: '0 0 6px #00ff88' }} />
        <span className="font-rajdhani text-xs tracking-widest text-gray-400 uppercase">
          System Online
        </span>
      </div>
    </nav>
  )
}
