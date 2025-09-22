import React from 'react';
import { Heart, MessageCircle, Share2, Music, Award, BookOpen, Link } from 'lucide-react';

const feedItems = [
    { id: 1, author: 'Benny', time: '2h ago', content: 'The new gallery is live, check it out. Dropping a new track next week too. Get ready to feel the vibe. ❄️ #NewMusic #SnowTigerBeats', link: 'https://imgur.com/gallery/g-b-nny-b-l-ciaga-bl-u-c-KngrI70#fWHMHpt', image: 'https://i.imgur.com/sS40iL7.jpeg', likes: '1.2k', comments: '256' },
    { id: 2, author: 'Benny', time: '1d ago', content: 'Just chilling in the studio, crafting some winter magic. The creative flow is strong today.', image: 'https://i.imgur.com/yP3f8pX.jpeg', likes: '2.5k', comments: '489' },
    { id: 3, author: 'Benny', time: '3d ago', content: 'Wisdom of the day: The loudest roar comes from the quietest confidence. Stay true to your stripes.', image: null, likes: '5.1k', comments: '1.1k' },
    { id: 4, author: 'Benny', time: '5d ago', content: 'Deep in thought, reflecting on the journey. Every step, every beat, every word shapes who we are.', image: 'https://i.imgur.com/eE1v9g1.jpeg', likes: '3.8k', comments: '765' },
];

const projects = [ { name: 'Album "Winter Soul"', status: 'In Progress' }, { name: 'Poetry Book "Crystal Thoughts"', status: 'Writing Phase' }];
const journalEntry = { title: 'The Sound of Silence', preview: 'Today, I found inspiration not in noise, but in the profound silence of a snowy morning...' };
const accomplishments = [ 'Won "Best Chillwave Artist" at the Animal Music Awards', 'Featured on the cover of "Vogue Pets"' ];

const Feed: React.FC = () => {
    return (
        <>
            {/* Hero Banner */}
            <div className="relative w-full h-72 sm:h-96 md:h-[32rem] rounded-lg overflow-hidden mb-8 shadow-2xl shadow-brand-cyan/20">
                <img 
                    src="https://i.imgur.com/W05sRlw.jpeg" 
                    alt="Benny promotional banner"
                    className="absolute inset-0 w-full h-full object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent"></div>
                <div className="relative h-full flex items-center justify-center text-center p-4">
                    <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-wider leading-tight drop-shadow-lg">
                        ⨀G BΞNNY<br />BᾱLξΠCiAGA BLᾱuΠCØ™️
                    </h1>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Feed Content */}
                <div className="lg:col-span-2 space-y-8">
                    {feedItems.map(item => (
                        <div key={item.id} className="bg-brand-card rounded-lg shadow-lg overflow-hidden border border-brand-cyan/20">
                            <div className="p-6">
                                <div className="flex items-center space-x-4">
                                    <img className="h-12 w-12 rounded-full object-cover" src="https://i.imgur.com/9r3c3eL.jpeg" alt="Benny" />
                                    <div>
                                        <p className="font-bold text-white">Benny the Snow Tiger</p>
                                        <p className="text-xs text-gray-400">{item.time}</p>
                                    </div>
                                </div>
                                <p className="mt-4 text-gray-300">{item.content}</p>
                                {item.link && (
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-brand-cyan hover:underline inline-block mt-2 font-semibold"
                                    >
                                        View Gallery &rarr;
                                    </a>
                                )}
                            </div>
                            {item.image && <img className="w-full h-auto object-cover" src={item.image} alt="Feed content" />}
                            <div className="p-4 flex justify-around items-center border-t border-gray-700">
                               <button className="flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-colors"> <Heart size={20} /> <span>{item.likes}</span></button>
                               <button className="flex items-center space-x-2 text-gray-400 hover:text-brand-blue transition-colors"><MessageCircle size={20} /> <span>{item.comments}</span></button>
                               <button className="flex items-center space-x-2 text-gray-400 hover:text-brand-cyan transition-colors"><Share2 size={20} /> <span>Share</span></button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Sidebar */}
                <div className="space-y-8">
                    <div className="bg-brand-card p-6 rounded-lg shadow-lg border border-brand-cyan/20">
                        <h3 className="flex items-center text-xl font-bold font-display text-white mb-4"><Music size={24} className="mr-3 text-brand-cyan" /> New Projects</h3>
                        <ul className="space-y-3 text-gray-300">
                            {projects.map(p => <li key={p.name}><span className="font-semibold">{p.name}</span> - <span className="text-brand-cyan text-sm">{p.status}</span></li>)}
                        </ul>
                    </div>
                    <div className="bg-brand-card p-6 rounded-lg shadow-lg border border-brand-cyan/20">
                        <h3 className="flex items-center text-xl font-bold font-display text-white mb-4"><BookOpen size={24} className="mr-3 text-brand-cyan" /> Journal</h3>
                        <h4 className="font-semibold text-white">{journalEntry.title}</h4>
                        <p className="text-gray-400 mt-2 text-sm italic">"{journalEntry.preview}"</p>
                    </div>
                     <div className="bg-brand-card p-6 rounded-lg shadow-lg border border-brand-cyan/20">
                        <h3 className="flex items-center text-xl font-bold font-display text-white mb-4"><Award size={24} className="mr-3 text-brand-cyan" /> Recent Accomplishments</h3>
                        <ul className="space-y-3 list-disc list-inside text-gray-300">
                            {accomplishments.map(a => <li key={a}>{a}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Feed;