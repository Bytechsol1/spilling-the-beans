import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, MessageCircle, Send, Loader2 } from 'lucide-react';
import { MENU_ITEMS } from '../utils/data';

export const AiBarista: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAsk = async () => {
    if (!prompt.trim()) return;
    
    // Check for API key availability without exposing it in error messages unnecessarily
    const apiKey = process.env.API_KEY;
    
    if (!apiKey) {
      setError("AI Service is currently offline (Missing API Key). Please try exploring the menu manually!");
      return;
    }

    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const ai = new GoogleGenAI({ apiKey });
      
      const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.price}): ${item.description}`).join('\n');
      
      const systemInstruction = `You are a friendly, hipster barista at "Spilling the Beans". 
      Recommend ONE item from the following menu based on the user's mood or preference. 
      Keep it short, punchy, and use a coffee pun if possible.
      
      MENU:
      ${menuContext}`;

      const modelResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      setResponse(modelResponse.text || "I'm not sure what to recommend, but the Espresso Milk Shake is always a winner!");
    } catch (err) {
      console.error(err);
      setError("The barista is a bit overwhelmed right now. Please ask again in a moment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-coffee-800 text-stone-100">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-orange-500 rounded-full mb-4 shadow-lg shadow-orange-500/20">
            <Sparkles className="text-white h-8 w-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3">AI Barista</h2>
          <p className="text-coffee-200">Not sure what to get? Tell us how you're feeling, and we'll pick the perfect drink.</p>
        </div>

        <div className="bg-coffee-900/50 backdrop-blur-sm p-6 rounded-2xl border border-coffee-700 shadow-xl">
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., I need to stay awake for finals..."
              className="flex-1 bg-coffee-950 border border-coffee-700 rounded-xl px-4 py-3 text-white placeholder-coffee-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            />
            <button
              onClick={handleAsk}
              disabled={loading || !prompt.trim()}
              className="bg-orange-600 hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl transition-colors flex items-center gap-2 font-semibold"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Send size={18} />}
              <span className="hidden sm:inline">Ask</span>
            </button>
          </div>

          {error && (
            <div className="text-red-300 bg-red-900/20 p-4 rounded-xl border border-red-900/50 text-sm">
              {error}
            </div>
          )}

          {response && (
            <div className="text-left bg-coffee-800 p-6 rounded-xl border border-coffee-600 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex gap-3">
                <div className="bg-orange-100 p-2 rounded-full h-fit">
                   <MessageCircle className="text-orange-600 h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif text-lg text-orange-200 mb-1">Barista says:</p>
                  <p className="text-lg leading-relaxed">{response}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};