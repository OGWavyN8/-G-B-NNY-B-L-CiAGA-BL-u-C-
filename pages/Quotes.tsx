
import React, { useState, useCallback } from 'react';
import PageTitle from '../components/PageTitle';
import { generateWisdom } from '../services/geminiService';
import { Sparkles, Loader } from 'lucide-react';

const initialQuotes = [
  "The truest art is not in the creation, but in the courage to express your soul.",
  "In the quiet of the snow, you can hear the rhythm of the universe. Listen closely.",
  "Your stripes are your story. Wear them with pride, for they are uniquely yours.",
  "A beat can move your feet, but a melody with heart can move your spirit."
];

const Quotes: React.FC = () => {
  const [generatedQuote, setGeneratedQuote] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerateQuote = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setGeneratedQuote('');
    try {
      const wisdom = await generateWisdom();
      setGeneratedQuote(wisdom);
    } catch (err) {
      setError('Failed to generate wisdom. The universe is quiet right now.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div>
      <PageTitle title="Words of Wisdom" subtitle="Inspiration from the Snow Tiger" />

      <div className="text-center mb-12">
        <button
          onClick={handleGenerateQuote}
          disabled={isLoading}
          className="bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-brand-cyan/50 transform hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
        >
          {isLoading ? (
            <>
              <Loader className="animate-spin mr-2" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2" />
              Generate New Wisdom
            </>
          )}
        </button>
      </div>

      {error && <p className="text-center text-red-500 mb-6">{error}</p>}
      
      {generatedQuote && (
         <div className="mb-12">
            <blockquote className="bg-brand-card border-l-4 border-brand-cyan p-6 rounded-r-lg shadow-xl text-center max-w-3xl mx-auto">
              <p className="text-xl italic text-white">"{generatedQuote}"</p>
              <footer className="mt-4 text-sm text-brand-cyan">- Benny's AI Wisdom</footer>
            </blockquote>
         </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {initialQuotes.map((quote, index) => (
          <div key={index} className="bg-brand-card p-6 rounded-lg shadow-lg border border-gray-700 hover:border-brand-cyan transition-colors duration-300">
            <p className="text-lg italic text-gray-300">"{quote}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Quotes;
