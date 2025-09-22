
import React, { useState, useCallback } from 'react';
import PageTitle from '../components/PageTitle';
import { generateSocialPost } from '../services/geminiService';
import { Sparkles, Loader, Link } from 'lucide-react';

interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  }
}

const Creator: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [post, setPost] = useState<string>('');
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleGenerate = useCallback(async () => {
    if (!topic.trim()) return;

    setIsLoading(true);
    setError('');
    setPost('');
    setSources([]);

    try {
      const result = await generateSocialPost(topic);
      setPost(result.text);
      setSources(result.sources);
    } catch (err) {
      setError('Failed to generate post. The digital ether is turbulent today.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [topic]);

  return (
    <div>
      <PageTitle title="Creator Studio" subtitle="Craft Social Posts with AI Grounding" />

      <div className="max-w-3xl mx-auto bg-brand-card p-8 rounded-lg shadow-2xl border border-brand-cyan/20">
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder="Enter a topic (e.g., 'latest AI in music')"
            className="flex-grow bg-brand-dark/50 border border-gray-600 rounded-full py-3 px-6 text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan"
            disabled={isLoading}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !topic.trim()}
            className="bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-brand-cyan/50 transform hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <Loader className="animate-spin mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2" />
                Generate Post
              </>
            )}
          </button>
        </div>
        <p className="text-xs text-gray-500 text-center mt-4">Powered by Gemini with Google Search grounding.</p>
      </div>

      {error && <p className="text-center text-red-500 mt-6">{error}</p>}
      
      {(post || sources.length > 0) && (
        <div className="max-w-3xl mx-auto bg-brand-card p-8 rounded-lg shadow-xl mt-8 border border-gray-700">
          {post && (
            <>
              <h2 className="text-2xl font-display font-bold text-white mb-4">Generated Post</h2>
              <div className="bg-brand-dark/50 p-6 rounded-lg whitespace-pre-wrap text-gray-300">
                {post}
              </div>
            </>
          )}

          {sources.length > 0 && (
            <>
              <h3 className="text-xl font-display font-bold text-white mt-6 mb-3">Sources</h3>
              <ul className="space-y-2">
                {sources.map((source, index) => (
                  source.web && (
                    <li key={index}>
                      <a
                        href={source.web.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-brand-cyan hover:underline"
                      >
                        <Link size={16} />
                        <span>{source.web.title || source.web.uri}</span>
                      </a>
                    </li>
                  )
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Creator;
