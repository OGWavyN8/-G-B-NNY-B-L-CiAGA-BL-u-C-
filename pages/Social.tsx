import React from 'react';
import PageTitle from '../components/PageTitle';
import { Youtube, Twitter, Instagram, Facebook, AtSign, Ghost } from 'lucide-react';

const TikTokIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    {...props}
  >
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.95-6.43-2.88-1.59-1.93-2.33-4.52-1.97-7.12.31-2.28 1.5-4.29 3.12-5.63 1.6-1.34 3.6-2.01 5.6-2.02v3.82c-.87 0-1.73.01-2.6.02-1.08.01-2.15.52-2.9 1.35-.91.96-1.41 2.24-1.39 3.61.02 1.44.57 2.82 1.5 3.86.87 1.01 2.11 1.53 3.4 1.51 1.3-.02 2.54-.57 3.44-1.56.94-1.02 1.45-2.35 1.43-3.73.01-3.2-.01-6.4-.01-9.6z" />
  </svg>
);


const socialLinks = [
  { name: 'YouTube', icon: Youtube, url: 'https://www.youtube.com/@OGBeNNYBaLenCiAGABLauncO', handle: '@OGBeNNYBaLenCiAGABLauncO', backgroundImage: 'https://i.imgur.com/eE1v9g1.jpeg' },
  { name: 'X.com', icon: Twitter, url: '#', handle: '@SnowTigerFlow' },
  { name: 'Instagram', icon: Instagram, url: '#', handle: '@BennyTheTiger' },
  { name: 'TikTok', icon: TikTokIcon, url: 'https://www.tiktok.com/@wahvay.tv', handle: '@wahvay.tv', backgroundImage: 'https://i.imgur.com/zH6g2kL.jpeg' },
  { name: 'Threads', icon: AtSign, url: '#', handle: '@BennyThreads' },
  { name: 'Facebook', icon: Facebook, url: '#', handle: '/BennyMusic' },
  { name: 'Snapchat', icon: Ghost, url: '#', handle: '@BennySnaps' },
];

const Social: React.FC = () => {
  return (
    <div>
      <PageTitle title="Connect with Benny" subtitle="Join the Global Vibe" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-brand-card p-8 rounded-lg shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300 border-2 border-brand-card hover:border-brand-cyan relative overflow-hidden bg-cover bg-center"
            style={link.backgroundImage ? { backgroundImage: `url(${link.backgroundImage})` } : {}}
          >
            {link.backgroundImage && <div className="absolute inset-0 bg-black/60 group-hover:bg-brand-dark/70 transition-colors duration-300 z-0"></div>}
            <div className="relative z-10">
              <link.icon size={64} className="mx-auto text-gray-400 group-hover:text-brand-cyan transition-colors duration-300" />
              <h3 className="mt-4 text-2xl font-bold text-white font-display">{link.name}</h3>
              <p className="mt-1 text-brand-blue group-hover:text-brand-cyan transition-colors duration-300">{link.handle}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Social;