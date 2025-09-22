
import React, { useState, useRef, useEffect, useCallback } from 'react';
import PageTitle from '../components/PageTitle';
import { startChat } from '../services/geminiService';
import type { Chat } from '@google/genai';
import { Send, User, Bot, Loader } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const AiTraining: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    try {
      const chatSession = startChat();
      setChat(chatSession);
       setMessages([{ role: 'model', text: "Greetings. I am Benny's AI consciousness. What wisdom do you seek today?" }]);
    } catch (err) {
      setError('Could not initialize AI chat session. Please check your API key.');
      console.error(err);
    }
  }, []);

  const handleSendMessage = useCallback(async () => {
    if (!input.trim() || !chat || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError('');

    try {
      const stream = await chat.sendMessageStream({ message: input });
      let modelResponse = '';
      setMessages((prev) => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = modelResponse;
            return newMessages;
        });
      }
    } catch (err) {
      setError('The AI is currently meditating. Please try again later.');
      console.error(err);
       setMessages((prev) => prev.filter(msg => msg.role !== 'user' || msg.text !== userMessage.text));
    } finally {
      setIsLoading(false);
    }
  }, [chat, input, isLoading]);

  return (
    <div>
      <PageTitle title="Chat with Benny's AI" subtitle="Connect with a Digital Consciousness" />
      <div className="bg-brand-card max-w-4xl mx-auto rounded-lg shadow-2xl border border-brand-cyan/20 flex flex-col h-[70vh]">
        <div className="flex-grow p-6 overflow-y-auto space-y-6">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'model' && <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-cyan flex items-center justify-center text-brand-dark"><Bot /></div>}
              <div className={`max-w-md p-4 rounded-lg ${msg.role === 'user' ? 'bg-brand-blue text-white' : 'bg-brand-dark/50 text-gray-300'}`}>
                {msg.text || <Loader className="animate-spin" size={20} />}
              </div>
               {msg.role === 'user' && <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center text-white"><User /></div>}
            </div>
          ))}
          {error && <p className="text-red-500 text-center">{error}</p>}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask Benny anything..."
              className="flex-grow bg-brand-dark/50 border border-gray-600 rounded-full py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-brand-cyan"
              disabled={isLoading || !chat}
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !input.trim() || !chat}
              className="bg-brand-blue rounded-full p-3 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-cyan transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiTraining;
