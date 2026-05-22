import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Loader2 } from 'lucide-react';

export default function App() {
  const [transcript, setTranscript] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);

  async function generateSummary() {
    setLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transcript }),
      });
      const data = await response.json();
      if (data.summary) {
        setSummary(data.summary);
      } else {
        throw new Error(data.error || '生成失敗');
      }
    } catch (error) {
      console.error(error);
      alert('生成失敗，請稍後再試。');
    } finally {
      setLoading(false);
    }
  }

  function copyToClipboard() {
    if (summary) {
        navigator.clipboard.writeText(summary);
        alert('已複製到剪貼簿');
    }
  }

  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-200 p-8 font-sans">
      <header className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">AI 會議記錄生成與翻譯工具</h1>
        <p className="text-slate-400 mt-2">貼上您的逐字稿，讓我們為您整理重點。</p>
      </header>

      <main className="max-w-4xl mx-auto space-y-6">
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="請在此貼上會議逐字稿..."
          className="w-full h-64 p-4 rounded-xl border border-slate-800 bg-[#161920] focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm text-slate-300"
        />
        
        <button
          onClick={generateSummary}
          disabled={loading || !transcript}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 disabled:bg-slate-700 transition shadow-md shadow-indigo-600/30"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : null}
          {loading ? '生成中...' : '生成總結與翻譯'}
        </button>

        {summary && (
          <div className="p-6 rounded-xl border border-slate-800 bg-[#161920] relative shadow-lg">
            <button
               onClick={copyToClipboard}
               className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition"
               title="複製"
            >
                <Copy size={20} />
            </button>
            <div className="prose prose-invert max-w-none text-slate-300">
              <ReactMarkdown>{summary}</ReactMarkdown>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

