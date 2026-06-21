import { useState } from 'react';
import { Bot, Search, Sparkles, Loader2, X } from 'lucide-react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState('search'); // 'search' | 'recommend'
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const { data } = await api.post('/ai/search', { query: query.trim() });
      setResult({ type: 'search', ...data.data });
    } catch (error) {
      setResult({ type: 'error', message: 'AI search unavailable. Try again later.' });
    } finally {
      setLoading(false);
    }
  };

  const handleRecommend = async () => {
    setLoading(true);
    setResult(null);
    try {
      const { data } = await api.post('/ai/recommendations', { preferences: query.trim() || 'general' });
      setResult({ type: 'recommend', ...data.data });
    } catch (error) {
      setResult({ type: 'error', message: 'AI recommendations unavailable. Try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-primary-500 to-purple-600 rounded-2xl shadow-2xl shadow-primary-500/30 flex items-center justify-center hover:scale-105 transition-all ai-pulse"
        title="AI Assistant"
      >
        <Bot className="w-7 h-7 text-white" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col animate-[slideUp_300ms_ease-out]">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">AI Assistant</h3>
                  <p className="text-xs text-gray-500">Powered by Groq</p>
                </div>
              </div>
              <button onClick={() => { setIsOpen(false); setResult(null); setQuery(''); }} className="p-2 hover:bg-gray-100 rounded-xl">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Mode tabs */}
            <div className="flex gap-1 p-3 bg-gray-50 mx-4 mt-3 rounded-xl">
              <button
                onClick={() => { setMode('search'); setResult(null); setQuery(''); }}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  mode === 'search' ? 'bg-white shadow-sm text-primary-700' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Search className="w-4 h-4" />
                Smart Search
              </button>
              <button
                onClick={() => { setMode('recommend'); setResult(null); setQuery(''); }}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  mode === 'recommend' ? 'bg-white shadow-sm text-primary-700' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Recommend
              </button>
            </div>

            {/* Input */}
            <div className="p-4">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (mode === 'search' ? handleSearch() : handleRecommend())}
                  placeholder={mode === 'search' ? 'e.g., tech events in San Francisco this weekend' : 'e.g., I like tech and music, free events preferred'}
                  className="input-field pr-24"
                />
                <button
                  onClick={mode === 'search' ? handleSearch : handleRecommend}
                  disabled={loading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary py-1.5 px-4 text-sm"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : mode === 'search' ? 'Search' : 'Get Picks'}
                </button>
              </div>
            </div>

            {/* Results */}
            <div className="flex-1 overflow-y-auto px-4 pb-4">
              {loading && (
                <div className="flex flex-col items-center justify-center py-12 gap-3">
                  <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
                  <p className="text-sm text-gray-500">AI is thinking...</p>
                </div>
              )}

              {result?.aiMessage && (
                <div className="bg-primary-50 rounded-xl p-3 mb-4">
                  <p className="text-sm text-primary-800">{result.aiMessage}</p>
                </div>
              )}

              {result?.events?.length > 0 && (
                <div className="space-y-2">
                  {result.events.map(event => (
                    <Link
                      key={event._id}
                      to={`/events/${event._id}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                    >
                      <img
                        src={event.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=100'}
                        alt={event.name}
                        className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900 truncate">{event.name}</p>
                        <p className="text-xs text-gray-500 truncate">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} &bull; {event.venue}
                        </p>
                        <span className="text-xs font-bold text-primary-600">
                          {event.price === 0 ? 'FREE' : `$${event.price}`} &bull; {event.availableSeats} seats
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {result?.type === 'error' && (
                <div className="text-center py-8">
                  <p className="text-sm text-red-500">{result.message}</p>
                </div>
              )}

              {!loading && !result && (
                <div className="text-center py-10">
                  <Bot className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-sm text-gray-400">
                    {mode === 'search' 
                      ? 'Describe what kind of event you\'re looking for!'
                      : 'Tell me your preferences and I\'ll find the best events for you!'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
