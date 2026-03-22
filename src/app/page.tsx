'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function KeywordResearchPage() {
  const [form, setForm] = useState({
    seedKeyword: '',
    geography: '',
    intent: 'informational',
    competitors: '',
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `You are an expert SEO keyword researcher. Generate a comprehensive keyword research report based on:

**Seed Keyword:** ${form.seedKeyword}
**Target Geography:** ${form.geography}
**Content Intent:** ${form.intent}
**Competitor Sites:** ${form.competitors}

Provide a detailed keyword research report including:
1. Primary and secondary keyword list with search intent classification
2. Keyword difficulty scores (Easy/Medium/Hard)
3. Estimated search volume indicators (Low/Medium/High)
4. Long-tail keyword opportunities
5. Content angle suggestions for each primary keyword
6. Questions/People Also Ask opportunities
7. Keyword clustering for pillar page strategy
8. SERP feature opportunities (featured snippets, PAA, etc.)`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating keyword research.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            AI Keyword Research Generator
          </h1>
          <p className="text-slate-400 mt-2">Generate keyword lists, clusters, difficulty scores, and content angle suggestions</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-emerald-300">Research Inputs</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Seed Keyword</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., email marketing software"
                  value={form.seedKeyword}
                  onChange={e => setForm({ ...form, seedKeyword: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Target Geography</label>
                <input
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  placeholder="e.g., United States, Global, UK"
                  value={form.geography}
                  onChange={e => setForm({ ...form, geography: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Primary Content Intent</label>
                <select
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm"
                  value={form.intent}
                  onChange={e => setForm({ ...form, intent: e.target.value })}
                >
                  <option value="informational">Informational</option>
                  <option value="commercial">Commercial Investigation</option>
                  <option value="transactional">Transactional</option>
                  <option value="navigational">Navigational</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Competitor Domains</label>
                <textarea
                  className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-20"
                  placeholder="e.g., mailchimp.com, sendinblue.com"
                  value={form.competitors}
                  onChange={e => setForm({ ...form, competitors: e.target.value })}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all"
              >
                {loading ? 'Researching Keywords...' : 'Generate Keyword Report'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-emerald-300">Keyword Report</h2>
            <div className="prose prose-invert prose-sm max-w-none h-[500px] overflow-y-auto">
              {output ? (
                <div className="text-slate-200 leading-relaxed">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-slate-500 italic">Your keyword research report will appear here...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
