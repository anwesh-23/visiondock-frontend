import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import CameraFeed from './components/CameraFeed.jsx'
import StatusBox from './components/StatusBox.jsx'

export default function App() {
  // Shared state lifted up so CameraFeed can write and StatusBox can read
  const [detections, setDetections] = useState([])       // e.g. ["person", "car"]
  const [navStatus, setNavStatus] = useState('idle')     // 'idle' | 'clear' | 'obstacle' | 'loading' | 'error'
  const [errorMsg, setErrorMsg]   = useState('')
  const [cameraActive, setCameraActive] = useState(false)

  return (
    <div className="relative min-h-screen flex flex-col z-10">
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 gap-8">
        <CameraFeed
          setDetections={setDetections}
          setNavStatus={setNavStatus}
          setErrorMsg={setErrorMsg}
          cameraActive={cameraActive}
          setCameraActive={setCameraActive}
        />

        <StatusBox
          detections={detections}
          navStatus={navStatus}
          errorMsg={errorMsg}
          cameraActive={cameraActive}
        />
      </main>

      {/* Bottom signature line */}
      <footer className="text-center pb-4 text-xs font-rajdhani tracking-widest text-gray-600 uppercase">
        VisionDock · AI Navigation System · v1.0
      </footer>
    </div>
  )
}
