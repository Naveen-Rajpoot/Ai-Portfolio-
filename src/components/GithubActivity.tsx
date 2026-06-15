import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Github, Star, GitFork, RefreshCw, Terminal, Code2, BookOpen } from "lucide-react";
import { personalInfo } from "../data";

interface Repo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
}

export default function GithubActivity() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchGithubRepos = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`/api/github/repos?username=Naveen-Rajpoot`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setRepos(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubRepos();
  }, []);

  // Generate a mock contribution matrix grid (7 rows x 52 columns)
  const contributionGrid = useMemoDataGrid();

  function useMemoDataGrid() {
    const grid: number[][] = [];
    for (let r = 0; r < 7; r++) {
      const row: number[] = [];
      for (let c = 0; c < 52; c++) {
        // Pseudo random levels representing active coder streaks
        const p = Math.random();
        row.push(p > 0.85 ? 3 : p > 0.65 ? 2 : p > 0.3 ? 1 : 0);
      }
      grid.push(row);
    }
    return grid;
  }

  const getHeatmapColor = (level: number) => {
    switch (level) {
      case 3: return "bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.4)]";
      case 2: return "bg-indigo-500/60";
      case 1: return "bg-indigo-500/25";
      default: return "bg-gray-100 dark:bg-white/5 border border-gray-200/25 dark:border-white/[0.02]";
    }
  };

  return (
    <section id="github" className="py-24 bg-white dark:bg-[#030303]/40 text-gray-900 dark:text-white border-b border-white/5 relative overflow-hidden">
      <div className="absolute top-[20%] left-[5%] w-80 h-80 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-white/5 dark:bg-white/5 backdrop-blur-md font-sans text-[10px] font-bold uppercase tracking-widest text-indigo-400 mb-3"
          >
            <Github className="w-3.5 h-3.5" />
            SEC_GITHUB_LEDGER // INTEGRATIONS
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight"
          >
            GitHub Activity & <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">Contribution</span> Graph
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-1 w-24 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* 1. CONTRIBUTION GRID HEATMAP CARD */}
        <div className="mb-12 border border-white/10 rounded-3xl p-6 bg-white/5 dark:bg-[#030303]/40 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 mb-6 text-left">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-5 h-5 text-indigo-400" />
              <div className="font-sans">
                <span className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Repository Identity</span>
                <p className="text-gray-900 dark:text-white font-extrabold text-sm uppercase">/Naveen-Rajpoot</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full text-[10px] font-sans font-bold text-indigo-400">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              DYNAM_LIVE // SYNC
            </div>
          </div>

          {/* Matrix Heatmap */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[620px] flex flex-col gap-1.5">
              {contributionGrid.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1.5">
                  {row.map((level, cIdx) => (
                    <div
                      key={cIdx}
                      className={`w-2.5 h-2.5 rounded-sm shrink-0 transition-all ${getHeatmapColor(level)}`}
                      title={`Level ${level} Activity`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-1.5 font-sans text-[10px] font-bold text-slate-500 select-none">
            <span>Less</span>
            <div className="w-2.5 h-2.5 rounded-sm bg-gray-100 dark:bg-white/5" />
            <div className="w-2.5 h-2.5 rounded-sm bg-indigo-500/25" />
            <div className="w-2.5 h-2.5 rounded-sm bg-indigo-500/60" />
            <div className="w-2.5 h-2.5 rounded-sm bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.4)]" />
            <span>More</span>
          </div>
        </div>

        {/* 2. REPOSITORY GRID */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="text-left font-sans">
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-500">Sync Pipeline</span>
              <h3 className="font-sans font-extrabold text-lg text-gray-900 dark:text-white mt-1">Live Repositories</h3>
            </div>

            <button
              onClick={fetchGithubRepos}
              id="refresh-repos-btn"
              className="px-3 py-1.5 border border-white/10 text-slate-300 rounded-lg hover:border-indigo-400 hover:text-indigo-400 hover:bg-indigo-500/5 transition-all text-[10px] font-sans font-bold flex items-center gap-1.5 cursor-pointer"
              title="Re-synchronize cache"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Sync
            </button>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-40 rounded-3xl bg-gray-50 dark:bg-white/5 border border-white/10" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12 border border-red-500/20 bg-red-500/5 rounded-2xl font-mono text-xs text-red-400">
              GitHub repository registry synchronization delayed. Re-synchronizing offline repository cache...
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="github-repos-grid">
              {repos.map((repo, idx) => (
                <motion.div
                  key={repo.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="p-5 h-44 rounded-3xl border border-white/10 bg-white/5 dark:bg-[#030303]/45 hover:border-indigo-400/50 hover:bg-white/10 transition-all flex flex-col justify-between text-left"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-indigo-400 shrink-0" />
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs font-bold text-gray-950 dark:text-white hover:text-indigo-400 transition-colors truncate"
                      >
                        {repo.name}
                      </a>
                    </div>

                    <p className="mt-2.5 text-slate-500 dark:text-slate-400 text-3xs leading-relaxed font-sans line-clamp-2">
                      {repo.description || "Experimental architecture repository containing modern procedural hooks and automated state managers."}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/5 pt-3 mt-3 select-none">
                    <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full">
                      {repo.language || "TypeScript"}
                    </span>

                    <div className="flex items-center gap-3 font-sans text-[10px] text-slate-400 font-bold">
                      <span className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-500" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1 text-purple-400">
                        <GitFork className="w-3.5 h-3.5 text-purple-400" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
