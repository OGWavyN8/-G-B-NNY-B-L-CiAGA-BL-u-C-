import React, { useState } from 'react';
import PageTitle from '../components/PageTitle';

const images = [
  'https://i.imgur.com/fWHMHpt.png',
  'https://i.imgur.com/1i8aD3o.png',
  'https://i.imgur.com/J3x675z.png',
  'https://i.imgur.com/i9a5PAe.png',
  'https://i.imgur.com/v8o3Q4T.png',
  'https://i.imgur.com/YwNq6gG.png',
  'https://i.imgur.com/5uLz1oA.png',
  'https://i.imgur.com/R2eK6r9.png',
  'https://i.imgur.com/eE1v9g1.jpeg',
  'https://i.imgur.com/tH5g2kL.jpeg',
  'https://i.imgur.com/iY9f8pH.jpeg',
  'https://i.imgur.com/nJ5g2kL.jpeg',
  'https://i.imgur.com/kS5z1Jt.jpeg',
  'https://i.imgur.com/fJ4g3hH.jpeg',
  'https://i.imgur.com/bI9e6g7.jpeg',
  'https://i.imgur.com/yP3f8pX.jpeg',
  'https://i.imgur.com/0o3e8rR.jpeg',
  'https://i.imgur.com/9r3c3eL.jpeg',
  'https://i.imgur.com/qL3g7qW.jpeg',
  'https://i.imgur.com/yG6f3hM.jpeg',
  'https://i.imgur.com/aH4g2kL.jpeg',
  'https://i.imgur.com/oP3g1kJ.jpeg',
  'https://i.imgur.com/xG7f3hM.jpeg',
  'https://i.imgur.com/sS40iL7.jpeg',
  'https://i.imgur.com/zH6g2kL.jpeg',
];

const videos = [
  { src: 'https://i.imgur.com/tC71fE5.mp4', title: 'Goon4wavy Lookbook' },
];

const GalleryImage: React.FC<{ src: string; index: number; onClick: (src: string) => void; }> = ({ src, index, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className="overflow-hidden rounded-lg cursor-pointer group animate-neon-flash"
      style={{ animationDelay: `${index * 0.1}s`, animationDuration: `${2 + Math.random() * 2}s` }}
      onClick={() => onClick(src)}
    >
      <img
        src={src}
        alt={`Gallery image ${index + 1}`}
        className={`
          w-full h-full object-cover transform group-hover:scale-110 
          transition-all duration-500 ease-in-out aspect-square
          ${isLoaded ? 'opacity-100' : 'opacity-0'}
        `}
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
};


const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <div>
      <PageTitle title="Gallery & Videos" subtitle="Stills and Motion from Benny's World" />
      
      {/* Video Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold font-display text-center text-white mb-8">Video Showcase</h2>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-8 max-w-4xl mx-auto">
            {videos.map((video, index) => (
                <div key={index} className="bg-brand-card p-4 rounded-lg shadow-2xl border border-brand-cyan/20">
                    <video
                        src={video.src}
                        controls
                        muted
                        loop
                        playsInline
                        className="w-full h-auto rounded-md"
                    >
                        Your browser does not support the video tag.
                    </video>
                    <p className="text-center mt-4 font-semibold text-white tracking-wider">{video.title}</p>
                </div>
            ))}
        </div>
      </div>

      <hr className="border-brand-cyan/20 my-12" />
      
      {/* Image Gallery Section */}
      <h2 className="text-3xl font-bold font-display text-center text-white mb-8">Image Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, index) => (
          <GalleryImage 
            key={index} 
            src={src} 
            index={index} 
            onClick={setSelectedImg} 
          />
        ))}
      </div>

      {selectedImg && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 p-4"
          onClick={() => setSelectedImg(null)}
        >
          <img src={selectedImg} alt="Selected" className="max-w-full max-h-[90vh] rounded-lg shadow-2xl" />
        </div>
      )}
    </div>
  );
};

export default Gallery;