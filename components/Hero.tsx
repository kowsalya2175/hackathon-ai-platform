"use client";

import React, { useEffect, useState } from "react";

interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  target: number;
}

export default function Hero() {

  const [stats, setStats] = useState<StatItem[]>([
    { id: "throughput", label: "Data Synchronized", value: 0, suffix: " TB/s", target: 4.8 },
    { id: "latency", label: "Pipeline Sync Latency", value: 50, suffix: " ms", target: 8 },
    { id: "agents", label: "Autonomous Agent Clusters", value: 100, suffix: "+", target: 1420 },
  ]);

  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "Axiom Autonomous Data Agent Hub v2.4.0",
    "Type 'help' to view available system commands.",
    "",
  ]);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];
    if (cmd === "help") {
      response = [
        `axiom@console:~$ ${terminalInput}`,
        "Available commands:",
        "  init    - Initialize replication cluster",
        "  status  - Query active cluster health & latency",
        "  sync    - Start live event replication pipeline stream",
        "  clear   - Purge terminal logs",
      ];
    } else if (cmd === "init") {
      response = [
        `axiom@console:~$ ${terminalInput}`,
        "Initializing cluster...",
        "[SUCCESS] Active nodes mapping: 12 edge points configured.",
        "[SUCCESS] Regional storage node matching: AP-South-1 enabled.",
        "Cluster status: STANDBY (Ready for sync)",
      ];
    } else if (cmd === "status") {
      response = [
        `axiom@console:~$ ${terminalInput}`,
        "Querying global clusters...",
        "  Active Nodes: 1420 instances",
        "  Sync Latency: 8.4ms",
        "  Load Factor : 12.4% (Autoscaling standby)",
        "  Status      : OPTIMIZED",
      ];
    } else if (cmd === "sync") {
      response = [
        `axiom@console:~$ ${terminalInput}`,
        "Starting stream pipe postgres_edge -> bigquery...",
        "[sync] Ingested 149 events... (latency 3.2ms)",
        "[sync] Ingested 402 events... (latency 4.1ms)",
        "[sync] Ingested 1202 events... (success rate 100%)",
        "Pipeline status: ACTIVE (Data streaming)",
      ];
    } else if (cmd === "clear") {
      setTerminalLogs([]);
      setTerminalInput("");
      return;
    } else {
      response = [
        `axiom@console:~$ ${terminalInput}`,
        `Command not recognized: '${cmd}'. Type 'help' for support.`,
      ];
    }

    setTerminalLogs((prev) => [...prev, ...response, ""]);
    setTerminalInput("");
  };

  // Premium count up simulation on load
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const frameRate = 1000 / 60; // 60 FPS
    const totalFrames = duration / frameRate;
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      setStats((prevStats) =>
        prevStats.map((stat) => {
          const progress = frame / totalFrames;
          const easeOutQuad = 1 - (1 - progress) * (1 - progress);
          const currentValue =
            stat.id === "latency"
              ? Math.max(stat.target, Math.round(50 - (50 - stat.target) * easeOutQuad))
              : stat.target % 1 === 0
              ? Math.round(stat.target * easeOutQuad)
              : parseFloat((stat.target * easeOutQuad).toFixed(1));

          return {
            ...stat,
            value: currentValue,
          };
        })
      );

      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, frameRate);

    // Patch to add ID tracking to specific items
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden engineering-grid animate-fade-in-up"
      aria-labelledby="hero-heading"
    >
      {/* Background Grid Accent Lines */}
      <div className="absolute inset-0 engineering-grid-fine pointer-events-none opacity-50" />

      {/* Radiant Glow Orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-teal-dark/30 blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/4 left-1/3 w-[250px] h-[250px] rounded-full bg-accent-orange/5 blur-[80px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Hero Left: Heading & Call-to-Actions */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-accent-orange/20 bg-accent-orange/5 w-fit rounded">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-orange animate-ping" />
            <span className="text-[10px] font-mono tracking-widest text-accent-orange uppercase font-semibold">
              Engine v2.4.0 Live
            </span>
          </div>

          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-mono tracking-tight font-extrabold text-bg-light leading-[1.1] animate-fade-in-up delay-200"
          >
            Autonomous Data Pipelines. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-orange via-[#ffb86c] to-card-light">
              Engineered for Speed.
            </span>
          </h1>

          <p
            className="text-base sm:text-lg text-card-light/80 font-normal leading-relaxed max-w-xl animate-fade-in-up delay-400"
          >
            Ingest, structure, and synchronize complex multi-source data workflows. Axiom automates pipeline scaling and regional caching using high-fidelity AI agents.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-4 animate-fade-in-up delay-600">
            <a
              href="#pricing"
              className="relative group overflow-hidden px-6 py-3 bg-accent-orange text-oceanic-noir font-mono text-sm font-bold tracking-wider hover:bg-accent-orange/95 transition-all shadow-[0_0_20px_rgba(255,153,50,0.15)] rounded focus:outline-none"
            >
              Initialize Node
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-bg-light/30 transform translate-y-full group-hover:translate-y-0 transition-transform" />
            </a>
            <a
              href="#features"
              className="px-6 py-3 border border-card-light/10 bg-card-light/5 hover:bg-card-light/10 text-bg-light hover:border-accent-orange/30 font-mono text-sm tracking-wide transition-all rounded focus:outline-none flex items-center gap-2"
            >
              <span>$ cat axiom.config</span>
              <span className="text-accent-orange">→</span>
            </a>
          </div>

          {/* Interactive Statistics Grid */}
          <div
            className="grid grid-cols-3 gap-6 border-t border-card-light/10 pt-10 mt-6 animate-fade-in-up delay-800"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-mono font-bold text-bg-light">
                  {idx === 1 ? "" : ""}{stat.value}{stat.suffix}
                </span>
                <span className="text-[10px] sm:text-xs font-mono uppercase tracking-wider text-card-light/50 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Right: Technical AI Diagram / Floating Cards */}
        <div className="lg:col-span-5 relative w-full h-[380px] sm:h-[450px] flex items-center justify-center pointer-events-none select-none">
          {/* Engineering Graphic Blueprint Container */}
          <div className="absolute inset-0 border border-card-light/10 rounded-xl bg-oceanic-noir/60 backdrop-blur-sm overflow-hidden flex flex-col justify-between p-4 pointer-events-auto">
            
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-card-light/10 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
              </div>
              <span className="text-[10px] font-mono text-card-light/40 tracking-wider">axiom_agent_console.sys</span>
              <span className="w-3" />
            </div>

            {/* Interactive Terminal Window */}
            <div className="flex-1 flex flex-col justify-between font-mono text-[10px] overflow-hidden select-text text-left">
              {/* Output log */}
              <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-1.5 text-card-light/85 scrollbar-none">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="leading-relaxed whitespace-pre-wrap">
                    {log}
                  </div>
                ))}
              </div>

              {/* Input Form */}
              <form onSubmit={handleTerminalSubmit} className="flex items-center gap-1.5 border-t border-card-light/10 pt-2.5 mt-2">
                <span className="text-accent-orange font-bold">axiom@console:~$</span>
                <input
                  type="text"
                  placeholder="Type 'help'..."
                  value={terminalInput}
                  onChange={(e) => setTerminalInput(e.target.value)}
                  className="flex-1 bg-transparent text-bg-light border-none outline-none caret-accent-orange placeholder-card-light/30 focus:ring-0 p-0 text-[10px]"
                />
              </form>
            </div>
          </div>

          {/* Floating Glass Metric Card 1 */}
          <div className="absolute top-12 -left-6 glow-card rounded-lg p-3 flex items-center gap-3 animate-float pointer-events-auto" style={{ animationDelay: "1s" }}>
            <div className="w-8 h-8 rounded-full bg-accent-orange/10 flex items-center justify-center text-accent-orange">
              ⚡
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-card-light/50 uppercase tracking-wide">Sync Speed</span>
              <span className="text-xs font-mono font-bold text-bg-light">2.8 GB/s</span>
            </div>
          </div>

          {/* Floating Glass Metric Card 2 */}
          <div className="absolute bottom-16 -right-6 glow-card rounded-lg p-3 flex items-center gap-3 animate-float pointer-events-auto" style={{ animationDelay: "3s" }}>
            <div className="w-8 h-8 rounded-full bg-teal-dark/40 flex items-center justify-center text-card-light">
              ✓
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-card-light/50 uppercase tracking-wide">Success Rate</span>
              <span className="text-xs font-mono font-bold text-[#4ade80]">99.999%</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
