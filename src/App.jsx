import { useEffect, useState } from "react";

export default function App() {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState(null);
  const [copied, setCopied] = useState(null);

  const fetchJokes = () => {
    setLoading(true);
    setError("");
    setActive(null);

    fetch("https://api.freeapi.app/api/v1/public/randomjokes")
      .then((res) => res.json())
      .then((data) => {
        const list = data?.data?.data ?? [];
        // filter explicit for clean display; remove filter if you want all
        setJokes(list);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch jokes");
        setLoading(false);
      });
  };

  useEffect(() => { fetchJokes(); }, []);

  const copyJoke = (joke) => {
    navigator.clipboard.writeText(joke.content);
    setCopied(joke.id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (loading) return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-3">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-white rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
      <p className="text-zinc-600 text-xs tracking-widest uppercase">Loading jokes</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-4">
      <p className="text-zinc-500 text-xs tracking-widest uppercase">{error}</p>
      <button onClick={fetchJokes} className="text-xs tracking-widest uppercase text-zinc-400 border border-zinc-800 px-6 py-2.5 hover:bg-zinc-900 transition-colors duration-200">
        Retry
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* Top bar */}
      <div className="border-b border-zinc-900 px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-white rounded-full" />
          <span className="text-xs tracking-widest uppercase text-zinc-400">Joke Viewer</span>
        </div>
        <button
          onClick={fetchJokes}
          className="text-[0.65rem] tracking-widest uppercase text-zinc-500 hover:text-white border border-zinc-800 hover:border-zinc-600 px-4 py-1.5 transition-all duration-200"
        >
          Refresh
        </button>
      </div>

      {/* Hero */}
      <div className="max-w-5xl mx-auto px-6 py-16 border-b border-zinc-900">
        <p className="text-zinc-600 text-[0.65rem] tracking-[0.3em] uppercase mb-4">
          {jokes.length} jokes loaded
        </p>
        <h1 className="text-[clamp(3rem,10vw,20rem)] flex gap-4 font-black leading-none tracking-tighter text-white">
          Ha.<br />
          <span className="text-zinc-700">Ha.</span><br />
          <span className="text-zinc-800">Ha.</span>
        </h1>
      </div>

      {/* Jokes list */}
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col divide-y divide-zinc-900">
        {jokes.map((joke, i) => (
          <div
            key={joke.id}
            className={`group py-7 cursor-pointer transition-all duration-300 ${active === joke.id ? "pl-4 border-l-2 border-white -ml-4" : "hover:pl-4 hover:border-l-2 hover:border-zinc-700 hover:-ml-4"}`}
            onClick={() => setActive(active === joke.id ? null : joke.id)}
          >
            <div className="flex items-start justify-between gap-6">
              {/* Number */}
              <span className="text-[0.6rem] tracking-widest text-zinc-700 mt-1 w-6 shrink-0 font-mono">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <p className={`flex-1 leading-relaxed transition-colors duration-200 ${active === joke.id ? "text-white text-base" : "text-zinc-500 text-sm group-hover:text-zinc-300"}`}>
                {joke.content}
              </p>

              {/* Actions */}
              <div className="flex items-center gap-3 shrink-0 mt-0.5">
                <button
                  onClick={(e) => { e.stopPropagation(); copyJoke(joke); }}
                  className="text-[0.6rem] tracking-widest uppercase text-zinc-700 hover:text-white transition-colors duration-200"
                >
                  {copied === joke.id ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            {/* Expanded — categories */}
            {active === joke.id && joke.categories.length > 0 && (
              <div className="flex gap-2 mt-4 ml-9">
                {joke.categories.map((cat) => (
                  <span key={cat} className="text-[0.6rem] tracking-widest uppercase text-zinc-600 border border-zinc-800 px-2.5 py-0.5">
                    {cat}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="max-w-5xl mx-auto px-6 py-8 border-t border-zinc-900 flex items-center justify-between">
        <span className="text-[0.6rem] tracking-widest uppercase text-zinc-800">FreeAPI Jokes</span>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-1 h-1 bg-zinc-800 rounded-full" />
          ))}
        </div>
      </div>

    </div>
  );
}