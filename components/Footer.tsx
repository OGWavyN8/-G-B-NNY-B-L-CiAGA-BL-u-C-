
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-card/50">
      <div className="container mx-auto py-6 px-4 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} Benny's World. All Rights Reserved.</p>
        <p className="text-sm mt-2">The official digital universe of Benny the Snow Tiger.</p>
      </div>
    </footer>
  );
};

export default Footer;
