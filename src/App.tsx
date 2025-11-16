import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import HowToJoin from './pages/HowToJoin';
import HowToUse from './pages/HowToUse';
import Proposals from './pages/Proposals';
import Treasury from './pages/Treasury';
import Events from './pages/Events';
import Scholarships from './pages/Scholarships';
import Constitution from './pages/Constitution';
import OperatingBylaws from './pages/OperatingBylaws';
import SecurityPrivacy from './pages/SecurityPrivacy';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/how-to-join" element={<HowToJoin />} />
          <Route path="/how-to-use" element={<HowToUse />} />
          <Route path="/proposals" element={<Proposals />} />
          <Route path="/treasury" element={<Treasury />} />
          <Route path="/events" element={<Events />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/constitution" element={<Constitution />} />
          <Route path="/operating-bylaws" element={<OperatingBylaws />} />
          <Route path="/security-privacy" element={<SecurityPrivacy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
