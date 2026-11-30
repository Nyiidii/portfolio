import React from 'react';
import { Terminal, ShieldCheck, Mic, Activity } from 'lucide-react';

export default function ProjectMockup({ type, accent = '#00d4ff', compact = false }) {
  const pad = compact ? 'p-3 sm:p-4' : 'p-4 sm:p-6';

  if (type === 'debugger') {
    return (
      <div
        className={`w-full h-full rounded-xl bg-[#0a0d14] border border-white/15 ${pad} flex flex-col justify-between text-left overflow-hidden shadow-2xl`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[10px] sm:text-[11px] text-cyan-300/90">
            ws://socket.io/debug-room-42
          </span>
        </div>

        <div className="space-y-2 font-mono text-[10px] sm:text-xs leading-relaxed">
          <div className="flex items-center gap-2 text-neutral-400">
            <Terminal className="w-3.5 h-3.5 text-[#00d4ff] shrink-0" />
            <span>POST /api/v1/traces/analyze · 200 OK · 38ms</span>
          </div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5 text-neutral-200">
            <div className="text-[#00d4ff] text-[10px] mb-1">AI DIAGNOSTIC TRACE</div>
            <p className="text-neutral-300 text-[11px]">
              Race condition isolated in <code className="text-white">useSocketRoom()</code>.
              Apply cleanup unsubscribe before room join.
            </p>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-neutral-400">
          <span>3 PEERS CONNECTED</span>
          <span style={{ color: accent }}>LIVE SYNC ●</span>
        </div>
      </div>
    );
  }

  if (type === 'saas') {
    return (
      <div
        className={`w-full h-full rounded-xl bg-[#081110] border border-white/15 ${pad} flex flex-col justify-between text-left overflow-hidden shadow-2xl`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-mono text-[11px] text-white">FLOWGRID CONTROL</span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
            PG + MONGO
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 my-1">
          {[
            { k: 'P95 API', v: '24ms' },
            { k: 'THROUGHPUT', v: '4.2k/s' },
            { k: 'ERRORS', v: '0.01%' },
          ].map((stat) => (
            <div key={stat.k} className="rounded-lg bg-white/[0.04] border border-white/10 p-2">
              <div className="font-mono text-[9px] text-neutral-400">{stat.k}</div>
              <div className="font-display-condensed text-lg sm:text-xl font-bold text-white">
                {stat.v}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-end gap-1.5 h-12">
          {[42, 65, 58, 84, 72, 95, 88, 92].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-emerald-400/70"
              style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'security') {
    return (
      <div
        className={`w-full h-full rounded-xl bg-[#110e08] border border-white/15 ${pad} flex flex-col justify-between text-left overflow-hidden shadow-2xl`}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span className="font-mono text-[11px] text-white">eBPF POLICY GUARD</span>
          </div>
          <span className="font-mono text-[10px] text-amber-300">KERNEL HOOK ACTIVE</span>
        </div>

        <div className="space-y-2 font-mono text-[10px] sm:text-[11px]">
          <div className="flex justify-between items-center rounded bg-white/[0.04] px-2.5 py-1.5">
            <span className="text-neutral-300">sys_execve /app/worker</span>
            <span className="text-emerald-400">ALLOW</span>
          </div>
          <div className="flex justify-between items-center rounded bg-rose-500/10 border border-rose-500/30 px-2.5 py-1.5">
            <span className="text-rose-200">unverified_socket :4444</span>
            <span className="text-rose-400">BLOCKED</span>
          </div>
          <div className="flex justify-between items-center rounded bg-white/[0.04] px-2.5 py-1.5">
            <span className="text-neutral-300">OpenSSL TLS 1.3 Handshake</span>
            <span className="text-amber-300">VERIFIED</span>
          </div>
        </div>

        <div className="mt-3 pt-2 border-t border-white/10 font-mono text-[10px] text-neutral-400 flex justify-between">
          <span>ISOLATION: ENFORCED</span>
          <span>OVERHEAD &lt; 1.2%</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full rounded-xl bg-[#0e0b16] border border-white/15 ${pad} flex flex-col justify-between text-left overflow-hidden shadow-2xl`}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 mb-3">
        <div className="flex items-center gap-2">
          <Mic className="w-4 h-4 text-violet-400" />
          <span className="font-mono text-[11px] text-white">VOXOS LOCAL ENGINE</span>
        </div>
        <span className="font-mono text-[10px] text-violet-300">OLLAMA + WHISPER</span>
      </div>

      <div className="flex items-center gap-1 h-12 my-1">
        {[25, 55, 85, 40, 95, 65, 35, 78, 90, 50, 62, 30].map((bar, idx) => (
          <div
            key={idx}
            className="flex-1 rounded-full bg-violet-400/80"
            style={{ height: `${bar}%` }}
          />
        ))}
      </div>

      <div className="rounded-lg bg-white/[0.04] border border-white/10 p-2.5 font-mono text-[10px] sm:text-[11px] text-neutral-200">
        &ldquo;Open workspace terminal and run project test suite&rdquo; →{' '}
        <span className="text-violet-300">Executed (4 languages · Offline)</span>
      </div>
    </div>
  );
}
