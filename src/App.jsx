import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Hero } from './components/Hero';
import { ChatRoom } from './components/ChatRoom';
import { VideoCall } from './components/VideoCall';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#121216] to-[#0a0a0a]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/chat" element={<ChatRoom />} />
          <Route path="/video-call" element={<VideoCall />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
