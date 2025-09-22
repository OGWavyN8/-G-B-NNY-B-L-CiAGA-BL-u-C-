
import React from 'react';
import PageTitle from '../components/PageTitle';
import { PlayCircle, FileText } from 'lucide-react';

const tracks = [
  { title: 'Himalayan Echoes', album: 'Mountain Soul', duration: '4:12', art: 'https://i.imgur.com/qL3g7qW.jpeg' },
  { title: 'Crystal Flow', album: 'Mountain Soul', duration: '3:58', art: 'https://i.imgur.com/qL3g7qW.jpeg' },
  { title: 'Midnight Frost', album: 'Wintertide Beats', duration: '5:02', art: 'https://i.imgur.com/xG7f3hM.jpeg' },
  { title: 'Aurora Vibe', album: 'Wintertide Beats', duration: '4:30', art: 'https://i.imgur.com/xG7f3hM.jpeg' },
  { title: 'Silent Prowl', album: 'Solitude Grooves', duration: '6:15', art: 'https://i.imgur.com/fJ4g3hH.jpeg' },
];

const Music: React.FC = () => {
  return (
    <div>
      <PageTitle title="Benny's Beats" subtitle="The Soundtrack of a Snow Tiger" />

      <div className="space-y-4 mb-12">
        {tracks.map((track, index) => (
          <div key={index} className="bg-brand-card p-4 rounded-lg shadow-lg flex items-center space-x-4 border border-transparent hover:border-brand-cyan transition-all duration-300">
            <img src={track.art} alt={track.album} className="w-16 h-16 rounded-md object-cover" />
            <div className="flex-grow">
              <p className="font-bold text-white text-lg">{track.title}</p>
              <p className="text-sm text-gray-400">{track.album}</p>
            </div>
            <p className="text-gray-400 hidden sm:block">{track.duration}</p>
            <button className="text-brand-cyan hover:text-white transition-colors">
              <PlayCircle size={32} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-brand-card p-8 rounded-lg shadow-2xl text-center border border-brand-cyan/30">
        <FileText size={48} className="mx-auto text-brand-cyan mb-4" />
        <h2 className="text-2xl font-bold font-display text-white mb-2">Music Licensing</h2>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Interested in using Benny's music for your project? His beats are perfect for films, documentaries, commercials, and personal creations. For all licensing inquiries, please reach out to his management team.
        </p>
        <a 
          href="mailto:licensing@benny.world" 
          className="mt-6 inline-block bg-brand-blue hover:bg-brand-cyan text-white font-bold py-2 px-6 rounded-full transition-colors duration-300"
        >
          Contact for Licensing
        </a>
      </div>
    </div>
  );
};

export default Music;
