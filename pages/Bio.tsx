
import React from 'react';

const Bio: React.FC = () => {
  return (
    <div>
      {/* Banner Section */}
      <div className="w-full h-48 md:h-64 bg-brand-dark rounded-lg overflow-hidden relative">
         <img 
            src="https://i.imgur.com/nJ5g2kL.jpeg"
            alt="Benny's banner"
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent"></div>
      </div>
      
      {/* Profile Info Section */}
      <div className="flex flex-col md:flex-row items-center -mt-16 md:-mt-24 px-8 relative z-10">
          <img 
            src="https://i.imgur.com/eE1v9g1.jpeg" 
            alt="Benny in a thoughtful pose" 
            className="w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-brand-card shadow-lg flex-shrink-0"
          />
          <div className="md:ml-6 mt-4 md:mt-0 text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-bold font-display text-white tracking-wider">Benny the Snow Tiger</h1>
              <p className="text-lg text-brand-cyan">The Snow Tiger, The Legend</p>
          </div>
      </div>
      
      {/* Main Content Card */}
      <div className="bg-brand-card p-8 rounded-lg shadow-2xl border border-brand-cyan/20 mt-8">
        <div className="text-gray-300 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white font-display">Bio</h2>
            <p>
              Born in the ethereal peaks of the Himalayas, Benny is no ordinary snow tiger. He is a confluence of ancient wisdom and modern rhythm, a soul that expresses itself through the hypnotic beats of his music, the profound depth of his poetry, and the guiding light of his spiritual counsel. His journey from the silent mountains to the vibrant soundscapes of the global stage is a testament to his unique ability to connect with beings from all walks of life.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
            <div className="bg-brand-dark/50 p-4 rounded-lg">
              <span className="block text-sm text-brand-cyan uppercase tracking-wider">Age</span>
              <span className="text-2xl font-bold text-white">10</span>
            </div>
            <div className="bg-brand-dark/50 p-4 rounded-lg">
              <span className="block text-sm text-brand-cyan uppercase tracking-wider">Occupation</span>
              <span className="text-xl font-bold text-white">Artist, Poet, Counselor</span>
            </div>
            <div className="bg-brand-dark/50 p-4 rounded-lg">
              <span className="block text-sm text-brand-cyan uppercase tracking-wider">Partner</span>
              <span className="text-2xl font-bold text-white">Wavy</span>
            </div>
             <div className="bg-brand-dark/50 p-4 rounded-lg">
              <span className="block text-sm text-brand-cyan uppercase tracking-wider">Breed</span>
              <span className="text-2xl font-bold text-white">Snow Tiger</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white font-display">Role in Braintap</h2>
            <p>
              Within the innovative ecosystem of Braintap, Benny serves as the creative heart and a spiritual anchor. Alongside his partner Wavy, he channels universal frequencies into tangible art forms. Benny's role is to ensure that every creation is imbued with authenticity, soul, and a higher purpose, bridging the gap between technology and consciousness.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bio;
