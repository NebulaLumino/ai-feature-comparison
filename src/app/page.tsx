"use client";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ yourProduct: "", competitors: "", comparisonCategories: "", differentiators: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const generate = async () => {
    if (!form.yourProduct) { setError("Your product name is required."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Error"); return; }
      setResult(data.result);
    } catch { setError("Failed to generate."); } finally { setLoading(false); }
  };

  const copy = async () => { await navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-cyan-950 to-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-3">Feature Comparison Generator</h1>
          <p className="text-slate-400">Markdown comparison tables, pros/cons, and category winners for product marketing.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1">Your Product Name *</label>
              <input name="yourProduct" value={form.yourProduct} onChange={handleChange} placeholder="e.g., Acme Analytics"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Competitor Products</label>
              <input name="competitors" value={form.competitors} onChange={handleChange}
                placeholder="e.g., Google Analytics, Mixpanel, Amplitude"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Comparison Categories</label>
              <input name="comparisonCategories" value={form.comparisonCategories} onChange={handleChange}
                placeholder="e.g., Pricing, Features, Support, Ease of Use"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-1">Key Differentiators</label>
              <textarea name="differentiators" value={form.differentiators} onChange={handleChange} rows={3}
                placeholder="What makes your product uniquely better?"
                className="w-full bg-slate-800 border border-slate-600 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none resize-none" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button onClick={generate} disabled={loading}
              className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-900 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? "Generating Comparison..." : "Generate Feature Comparison"}
            </button>
          </div>
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-cyan-300">Comparison Table</h2>
              {result && <button onClick={copy} className="text-sm text-cyan-400 hover:text-cyan-300 border border-cyan-500/40 px-3 py-1 rounded-lg">{copied ? "✓ Copied" : "Copy"}</button>}
            </div>
            <div className="flex-1 bg-slate-800/50 rounded-xl p-5 overflow-y-auto max-h-[600px]">
              {result ? <pre className="whitespace-pre-wrap text-slate-200 text-sm leading-relaxed">{result}</pre> : (
                <div className="flex items-center justify-center h-full text-slate-500"><p>Comparison table will appear here...</p></div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
