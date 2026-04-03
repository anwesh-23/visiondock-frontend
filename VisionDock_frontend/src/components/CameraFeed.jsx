import { useRef, useState } from 'react'

const BACKEND_URL = 'http://localhost:5000/detect'

export default function CameraFeed({
  setDetections,
  setNavStatus,
  setErrorMsg,
  cameraActive,
  setCameraActive,
}) {
  const videoRef    = useRef(null)
  const canvasRef   = useRef(null)
  const streamRef   = useRef(null)
  const [detecting, setDetecting] = useState(false)

  // ── Start webcam ────────────────────────────────────────────────────────
  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
        audio: false,
      })
      streamRef.current       = stream
      videoRef.current.srcObject = stream
      await videoRef.current.play()
      setCameraActive(true)
      setNavStatus('idle')
      setDetections([])
      setErrorMsg('')
    } catch (err) {
      setErrorMsg(`Camera error: ${err.message}`)
      setNavStatus('error')
    }
  }

  // ── Stop webcam ──────────────────────────────────────────────────────────
  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    setCameraActive(false)
    setNavStatus('idle')
    setDetections([])
    setErrorMsg('')
  }

  // ── Capture frame → send to backend ─────────────────────────────────────
  async function detect() {
    if (!videoRef.current || !cameraActive) return

    setDetecting(true)
    setNavStatus('loading')
    setErrorMsg('')

    try {
      // Draw current video frame onto hidden canvas
      const video  = videoRef.current
      const canvas = canvasRef.current
      canvas.width  = video.videoWidth  || 640
      canvas.height = video.videoHeight || 480
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)

      // Convert canvas to blob (JPEG)
      const blob = await new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.92))

      // Build FormData and POST to backend
      const formData = new FormData()
      formData.append('image', blob, 'frame.jpg')

      const response = await fetch(BACKEND_URL, { method: 'POST', body: formData })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.error || `HTTP ${response.status}`)
      }

      const data = await response.json()
      const labels = data.detections || []

      setDetections(labels)
      setNavStatus(labels.length > 0 ? 'obstacle' : 'clear')
    } catch (err) {
      setErrorMsg(`Detection failed: ${err.message}`)
      setNavStatus('error')
      setDetections([])
    } finally {
      setDetecting(false)
    }
  }

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-6">

      {/* ── Video container ─────────────────────────────────────────────── */}
      <div className="relative w-full" style={{ aspectRatio: '16/9' }}>

        {/* Corner brackets */}
        <div className="corner-bracket tl" />
        <div className="corner-bracket tr" />
        <div className="corner-bracket bl" />
        <div className="corner-bracket br" />

        {/* Border glow frame */}
        <div className="absolute inset-0 rounded-none border border-dock-border"
             style={cameraActive ? { boxShadow: '0 0 30px rgba(0,212,255,0.15)' } : {}} />

        {/* Video element */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          style={{ background: '#030712', display: 'block' }}
          playsInline
          muted
        />

        {/* CRT scan lines overlay */}
        {cameraActive && (
          <>
            <div className="scan-overlay" />
            <div className="scan-line" />
          </>
        )}

        {/* Idle placeholder */}
        {!cameraActive && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            {/* Camera icon */}
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none"
                 xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.3 }}>
              <rect x="4" y="12" width="40" height="28" rx="3" stroke="#00d4ff" strokeWidth="2"/>
              <circle cx="24" cy="26" r="7" stroke="#00d4ff" strokeWidth="2"/>
              <rect x="16" y="8" width="8" height="4" rx="1" stroke="#00d4ff" strokeWidth="2"/>
            </svg>
            <span className="font-orbitron text-xs tracking-widest text-gray-600 uppercase">
              No Signal
            </span>
          </div>
        )}

        {/* LIVE badge */}
        {cameraActive && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2 py-1"
               style={{ background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,51,102,0.5)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-dock-red ring-pulse"
                 style={{ boxShadow: '0 0 6px #ff3366' }} />
            <span className="font-orbitron text-xs text-dock-red tracking-widest">LIVE</span>
          </div>
        )}

        {/* Detecting overlay */}
        {detecting && (
          <div className="absolute inset-0 flex items-center justify-center"
               style={{ background: 'rgba(0,0,0,0.5)' }}>
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 border-2 border-dock-cyan border-t-transparent rounded-full animate-spin" />
              <span className="font-orbitron text-xs text-dock-cyan tracking-widest">SCANNING</span>
            </div>
          </div>
        )}
      </div>

      {/* ── Buttons ─────────────────────────────────────────────────────── */}
      <div className="flex gap-4 flex-wrap justify-center">
        {!cameraActive ? (
          <button className="btn btn-cyan" onClick={startCamera}>
            ▶ Start Camera
          </button>
        ) : (
          <button className="btn btn-cyan" onClick={stopCamera}>
            ■ Stop Camera
          </button>
        )}

        <button
          className="btn btn-green"
          onClick={detect}
          disabled={!cameraActive || detecting}
        >
          {detecting ? '◌ Scanning...' : '◎ Detect'}
        </button>
      </div>

      {/* Hidden canvas used for frame capture */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
