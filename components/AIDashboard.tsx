"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

interface LogEvent {
  time: string;
  service: string;
  status: "SUCCESS" | "WARN" | "OPTIMIZED";
  message: string;
}

const mockLogs: LogEvent[] = [
  { time: "09:41:22", service: "stripe_sync", status: "SUCCESS", message: "processed 49 events, latency 3.4ms" },
  { time: "09:41:24", service: "pg_edge_replica", status: "SUCCESS", message: "replicated tables; 100% sync achieved" },
  { time: "09:41:27", service: "agent_router", status: "OPTIMIZED", message: "switched query route to cache layer (saved 40ms)" },
  { time: "09:41:31", service: "schema_scanner", status: "SUCCESS", message: "auto-parsed nullable string fields to Date object" },
  { time: "09:41:35", service: "salesforce_sink", status: "SUCCESS", message: "upserted 1,202 accounts; success rate 100%" },
  { time: "09:41:39", service: "cache_prewarm", status: "OPTIMIZED", message: "pre-warmed regional node in us-east-1" },
  { time: "09:41:42", service: "drift_telemetry", status: "WARN", message: "detected structure drift on 'payment_intent.metadata'" },
];

export default function AIDashboard() {
  const [logs, setLogs] = useState<LogEvent[]>(mockLogs.slice(0, 4));

  // Scroll logs simulation
  useEffect(() => {
    let logIndex = 4;
    const interval = setInterval(() => {
      setLogs((prev) => {
        const nextLog = mockLogs[logIndex];
        logIndex = (logIndex + 1) % mockLogs.length;
        
        // Keep a rolling buffer of 4 items
        const updated = [...prev.slice(1), nextLog];
        return updated;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="dashboard"
      className="py-24 max-w-7xl mx-auto px-6 relative border-t border-card-light/10 animate-fade-in-up"
      aria-labelledby="dashboard-heading"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-teal-dark/10 blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-3xl mb-16 text-center mx-auto">
        <span className="font-mono text-xs text-accent-orange tracking-widest uppercase font-semibold block mb-3">
          ANALYTICS INTERFACE
        </span>
        <h2
          id="dashboard-heading"
          className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-bg-light mb-4"
        >
          Visual operational intelligence.
        </h2>
        <p className="text-sm text-card-light/75 max-w-xl mx-auto">
          Monitor your automation clusters, throughput metrics, and self-healing schema transitions in real-time.
        </p>
      </div>

      {/* Premium Dashboard Shell */}
      <div className="border border-card-light/15 bg-oceanic-noir/65 rounded-xl overflow-hidden backdrop-blur-md shadow-2xl flex flex-col">
        
        {/* Terminal Header Bar */}
        <div className="border-b border-card-light/10 bg-[#172B36]/80 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <span className="h-4 w-[1px] bg-card-light/10 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-card-light/45">CLUSTER_ID:</span>
              <span className="text-xs font-mono text-bg-light">node-us-east-49</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 px-2 py-0.5 border border-[#4ade80]/20 bg-[#4ade80]/5 rounded text-[10px] font-mono font-bold text-[#4ade80]">
              <span className="w-1 h-1 rounded-full bg-[#4ade80] animate-ping" />
              CONNECTED
            </span>
            <span className="text-[10px] font-mono text-card-light/35">PING: 8ms</span>
          </div>
        </div>

        {/* Dashboard Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-card-light/10">
          
          {/* Left Panel: Analytics & Chart */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col gap-8">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 border border-card-light/10 bg-card-light/[0.01] rounded-lg">
                <span className="text-[10px] font-mono text-card-light/40 uppercase block mb-1">DATA THROUGHPUT</span>
                <span className="text-xl font-mono font-bold text-bg-light">847.4 MB/s</span>
              </div>
              <div className="p-4 border border-card-light/10 bg-card-light/[0.01] rounded-lg">
                <span className="text-[10px] font-mono text-card-light/40 uppercase block mb-1">CPU PILE LOAD</span>
                <span className="text-xl font-mono font-bold text-bg-light">12.4%</span>
              </div>
              <div className="p-4 border border-card-light/10 bg-card-light/[0.01] rounded-lg">
                <span className="text-[10px] font-mono text-card-light/40 uppercase block mb-1">AUTO INTEGRATIONS</span>
                <span className="text-xl font-mono font-bold text-accent-orange">142 Active</span>
              </div>
            </div>

            {/* Throughput SVG Chart */}
            <div className="flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-xs text-card-light/60">Flow Throughput History (last 60s)</span>
                <span className="font-mono text-[10px] text-accent-orange">Peak: 980 MB/s</span>
              </div>

              {/* Ingestion Chart */}
              <div className="w-full h-48 border border-card-light/5 rounded bg-card-light/[0.01] relative p-2">
                <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF9932" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#FF9932" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid lines */}
                  <line x1="0" y1="37.5" x2="500" y2="37.5" stroke="rgba(217, 232, 226, 0.05)" strokeDasharray="3 3" />
                  <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(217, 232, 226, 0.05)" strokeDasharray="3 3" />
                  <line x1="0" y1="112.5" x2="500" y2="112.5" stroke="rgba(217, 232, 226, 0.05)" strokeDasharray="3 3" />

                  {/* Gradient Area Fill */}
                  <path
                    d="M 0 150 Q 50 110 100 120 T 200 60 T 300 90 T 400 30 T 500 40 L 500 150 L 0 150 Z"
                    fill="url(#chartGrad)"
                  />
                  
                  {/* Flow Line */}
                  <path
                    d="M 0 150 Q 50 110 100 120 T 200 60 T 300 90 T 400 30 T 500 40"
                    fill="none"
                    stroke="#FF9932"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-card-light/35 mt-2">
                <span>60s ago</span>
                <span>30s ago</span>
                <span>Now</span>
              </div>
            </div>

          </div>

          {/* Right Panel: Live Logs / Notifications */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs text-card-light/60 uppercase tracking-wide block">
                Live Ingestion Stream
              </span>

              {/* Log stream block */}
              <div className="flex flex-col gap-3 min-h-[220px]">
                {logs.map((log, idx) => (
                  <div
                    key={`${log.time}-${idx}`}
                    className="p-3 border border-card-light/10 bg-[#172B36]/80 rounded font-mono text-[10px] transition-all duration-300 transform translate-y-0"
                  >
                    <div className="flex justify-between mb-1.5">
                      <span className="text-card-light/45">{log.time}</span>
                      <span
                        className={cn("px-1.5 py-0.5 rounded font-bold text-[8px]", {
                          "text-accent-orange border border-accent-orange/20 bg-accent-orange/5": log.status === "SUCCESS",
                          "text-yellow-400 border border-yellow-400/20 bg-yellow-400/5": log.status === "WARN",
                          "text-[#4ade80] border border-[#4ade80]/20 bg-[#4ade80]/5": log.status === "OPTIMIZED",
                        })}
                      >
                        {log.status}
                      </span>
                    </div>
                    <div className="text-card-light/75 mb-1 text-xs">
                      {log.service}
                    </div>
                    <div className="text-card-light/50">
                      {log.message}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Total items stats summary */}
            <div className="border-t border-card-light/10 pt-4 text-[10px] font-mono text-card-light/40 flex justify-between">
              <span>Total Streams monitored: 8</span>
              <span>Events today: 247,952</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
