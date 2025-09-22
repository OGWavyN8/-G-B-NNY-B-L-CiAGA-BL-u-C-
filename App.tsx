
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Feed from './pages/Feed';
import Bio from './pages/Bio';
import Gallery from './pages/Gallery';
import Quotes from './pages/Quotes';
import Music from './pages/Music';
import Social from './pages/Social';
import AiTraining from './pages/AiTraining';
import Fashion from './pages/Fashion';
import Journey from './pages/Journey';
import Store from './pages/Store';
import Creator from './pages/Creator';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Feed />} />
            <Route path="/bio" element={<Bio />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/quotes" element={<Quotes />} />
            <Route path="/music" element={<Music />} />
            <Route path="/social" element={<Social />} />
            <Route path="/ai-training" element={<AiTraining />} />
            <Route path="/fashion" element={<Fashion />} />
            <Route path="/store" element={<Store />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/creator" element={<Creator />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;