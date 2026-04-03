// StatusBox.jsx — displays detection results and navigation guidance

const STATUS_CONFIG = {
  idle: {
    label: 'Awaiting Input',
    sub: 'Start camera and press Detect to begin scanning',
    color: 'text-gray-500',
    borderColor: 'border-gray-700',
    bgColor: 'rgba(255,255,255,0.02)',
    glowClass: '',
    icon: '○',
  },
  loading: {
    label: 'Scanning...',
    sub: 'Sending frame to detection engine',
    color: 'text-dock-cyan',
    borderColor: 'border-dock-cyan',
    bgColor: 'rgba(0,212,255,0.04)',
    glowClass: 'glow-cyan',
    icon: '◌',
  },
  clear: {
    label: 'Path Clear',
    sub: 'No obstacles detected — safe to proceed',
    color: 'text-dock-green',
    borderColor: 'border-dock-green',
    bgColor: 'rgba(0,255,136,0.04)',
    glowClass: 'glow-green',
    icon: '✓',
  },
  obstacle: {
    label: 'Obstacle Detected',
    sub: 'Objects in path — proceed with caution',
    color: 'text-dock-red',
    borderColor: 'border-dock-red',
    bgColor: 'rgba(255,51,102,0.04)',
    glowClass: 'glow-red',
    icon: '⚠',
  },
  error: {
    label: 'System Error',
    sub: 'Connection or detection failure',
    color: 'text-dock-yellow',
    borderColor: 'border-dock-yellow',
    bgColor: 'rgba(255,214,10,0.04)',
    glowClass: 'glow-yellow',
    icon: '!',
  },
}

export default function StatusBox({ detections, navStatus, errorMsg, cameraActive }) {
  const cfg = STATUS_CONFIG[navStatus] || STATUS_CONFIG.idle

  return (
    <div className="w-full max-w-2xl relative">
      {/* Corner brackets */}
      <div className="corner-bracket tl" style={{ borderColor: 'inherit' }} />
      <div className="corner-bracket tr" style={{ borderColor: 'inherit' }} />
      <div className="corner-bracket bl" style={{ borderColor: 'inherit' }} />
      <div className="corner-bracket br" style={{ borderColor: 'inherit' }} />

      <div
        className={`border ${cfg.borderColor} p-6 transition-all duration-500`}
        style={{ background: cfg.bgColor }}
      >
        {/* Header row */}
        <div className="flex items-center justify-between mb-4">
          <span className="font-orbitron text-xs tracking-widest text-gray-500 uppercase">
            Navigation Status
          </span>
          {/* Animated status dot */}
          <div className={`w-2 h-2 rounded-full transition-all duration-500 ${
            navStatus === 'idle'    ? 'bg-gray-600' :
            navStatus === 'loading' ? 'bg-dock-cyan ring-pulse' :
            navStatus === 'clear'   ? 'bg-dock-green ring-pulse' :
            navStatus === 'obstacle'? 'bg-dock-red ring-pulse' :
                                      'bg-dock-yellow'
          }`}
          style={
            navStatus === 'clear'    ? { boxShadow: '0 0 8px #00ff88' } :
            navStatus === 'obstacle' ? { boxShadow: '0 0 8px #ff3366' } :
            navStatus === 'loading'  ? { boxShadow: '0 0 8px #00d4ff' } : {}
          } />
        </div>

        {/* Main status */}
        <div className="flex items-center gap-3 mb-2">
          <span className={`font-orbitron text-2xl font-black ${cfg.color} ${cfg.glowClass} transition-all duration-300`}>
            {cfg.icon}
          </span>
          <span className={`font-orbitron text-lg font-bold ${cfg.color} ${cfg.glowClass} transition-all duration-300`}>
            {cfg.label}
          </span>
        </div>

        {/* Sub-message */}
        <p className="font-rajdhani text-sm text-gray-500 tracking-wide mb-4">
          {navStatus === 'error' && errorMsg ? errorMsg : cfg.sub}
        </p>

        {/* Detections list */}
        {detections.length > 0 && (
          <div className="border-t border-gray-800 pt-4">
            <span className="font-orbitron text-xs tracking-widest text-gray-600 uppercase block mb-3">
              Detected Objects
            </span>
            <div className="flex flex-wrap gap-2">
              {detections.map((label, i) => (
                <span key={i} className="detect-tag">
                  {label}
                </span>
              ))}
            </div>
            <p className="font-rajdhani text-sm text-gray-500 mt-3 tracking-wide">
              Detected: <span className="text-gray-300">{detections.join(', ')}</span>
            </p>
          </div>
        )}

        {/* Idle hint when camera is off */}
        {!cameraActive && navStatus === 'idle' && (
          <div className="border-t border-gray-800 pt-4 flex items-center gap-2">
            <span className="font-orbitron text-xs text-dock-cyan tracking-widest opacity-60">
              ↑ Press START CAMERA to begin
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
