import React from 'react';
import PageTitle from '../components/PageTitle';

const brands = [
  { name: 'Grydn', logo: 'https://picsum.photos/seed/grydn/200/100', description: 'Cutting-edge streetwear with a futuristic aesthetic.' },
  { name: 'Goon4wavy', logo: 'https://i.imgur.com/zH6g2kL.jpeg', description: 'Bold and expressive apparel for the modern visionary.' },
  { name: '#LIRR', logo: 'https://picsum.photos/seed/lirr/200/100', description: 'Luxury items that blend classic style with contemporary cool.' },
];

const lookbookItems = [
  { type: 'video', src: 'https://i.imgur.com/tC71fE5.mp4' },
  { type: 'image', src: 'https://i.imgur.com/0o3e8rR.jpeg' },
  { type: 'image', src: 'https://i.imgur.com/yG6f3hM.jpeg' },
  { type: 'image', src: 'https://i.imgur.com/aH4g2kL.jpeg' },
  { type: 'image', src: 'https://i.imgur.com/oP3g1kJ.jpeg' },
];

const Fashion: React.FC = () => {
  return (
    <div>
      <PageTitle title="Benny's Style" subtitle="The Intersection of Fur and Fashion" />
      
      <div className="mb-16">
        <h2 className="text-3xl font-bold font-display text-center text-white mb-8">Associated Brands</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {brands.map((brand) => (
            <div key={brand.name} className="bg-brand-card p-6 rounded-lg shadow-lg text-center border border-gray-700 flex flex-col items-center justify-center">
              <img src={brand.logo} alt={`${brand.name} logo`} className="h-24 mx-auto mb-4 object-contain" />
              <h3 className="text-2xl font-semibold text-white mb-2">{brand.name}</h3>
              <p className="text-gray-400">{brand.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold font-display text-center text-white mb-8">Lookbook</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {lookbookItems.map((item, index) => (
             <div key={index} className={`overflow-hidden rounded-lg shadow-lg ${index === 0 && item.type === 'video' ? 'md:col-span-2 md:row-span-2' : ''}`}>
              {item.type === 'video' ? (
                <video 
                  src={item.src} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img 
                  src={item.src} 
                  alt={`Lookbook content ${index + 1}`} 
                  className="w-full h-full object-cover aspect-[3/4]"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Fashion;