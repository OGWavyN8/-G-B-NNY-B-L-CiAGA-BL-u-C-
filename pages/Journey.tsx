
import React from 'react';
import PageTitle from '../components/PageTitle';
import { Target, Star, Award } from 'lucide-react';

const goals = [
  { category: 'Short-Term', items: ["Finish the 'Winter Soul' album", "Collaborate with a fellow artist", "Master a new production software"] },
  { category: 'Long-Term', items: ["Embark on a world tour", "Establish a foundation for young artists", "Publish a collection of poetry and philosophy"] },
];

const accomplishments = [
  "Sold out the 'Himalayan Echoes' concert series",
  "Developed a unique sound blending ambient, hip-hop, and world music",
  "Mentored three up-and-coming artists",
  "Created a viral meditation track used globally",
];

const awards = [
  { name: 'Animal Music Awards - Best Chillwave Artist', year: '2023' },
  { name: 'The Vibe Magazine - Innovator of the Year', year: '2022' },
  { name: 'Pet Gala - Best Dressed', year: '2022' },
  { name: 'Independent Music Prize - Album of the Year Nominee', year: '2021' },
];

const InfoCard: React.FC<{ title: string, icon: React.ReactNode, children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-brand-card p-8 rounded-lg shadow-xl border border-brand-cyan/20">
        <div className="flex items-center mb-4">
            {icon}
            <h2 className="text-2xl font-bold font-display text-white ml-3">{title}</h2>
        </div>
        {children}
    </div>
);


const Journey: React.FC = () => {
  return (
    <div>
      <PageTitle title="Benny's Journey" subtitle="Milestones and Aspirations" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Goals */}
        <div className="space-y-8">
            <InfoCard title="Goals" icon={<Target size={28} className="text-brand-cyan"/>}>
              {goals.map(goal => (
                  <div key={goal.category} className="mb-4">
                      <h3 className="font-semibold text-lg text-brand-cyan mb-2">{goal.category}</h3>
                      <ul className="list-disc list-inside text-gray-300 space-y-1">
                          {goal.items.map(item => <li key={item}>{item}</li>)}
                      </ul>
                  </div>
              ))}
            </InfoCard>
        </div>

        {/* Accomplishments & Awards */}
        <div className="space-y-8">
            <InfoCard title="Accomplishments" icon={<Star size={28} className="text-brand-cyan"/>}>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                    {accomplishments.map(item => <li key={item}>{item}</li>)}
                </ul>
            </InfoCard>

            <InfoCard title="Certifications & Awards" icon={<Award size={28} className="text-brand-cyan"/>}>
                 <ul className="space-y-2 text-gray-300">
                    {awards.map(award => <li key={award.name}><span className="font-semibold">{award.name}</span> - <span className="text-gray-400">{award.year}</span></li>)}
                </ul>
            </InfoCard>
        </div>
      </div>
    </div>
  );
};

export default Journey;
