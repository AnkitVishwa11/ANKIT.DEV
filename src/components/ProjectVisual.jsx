import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  Briefcase,
  CalendarClock,
  Cpu,
  GraduationCap,
  Radio,
  ShieldAlert,
  Sparkles,
  Store,
  Trash2,
  Waypoints,
} from 'lucide-react';

/**
 * Bespoke illustrative visual schematics for each project so no two cards share an identical look.
 * Transparently badged as "Illustrative Visual" rather than pretending to be raw screenshots.
 */
export default function ProjectVisual({ type, accent, secondaryAccent, compact = false }) {
  const heightClass = compact ? 'h-48' : 'h-56 sm:h-64';

  const wrapperClass = `relative ${heightClass} w-full overflow-hidden rounded-xl border hairline bg-[#070a0e]`;

  const badge = (label) => (
    <span className="absolute bottom-2.5 right-2.5 z-20 rounded-full border border-white/10 bg-black/65 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-white/60 backdrop-blur-md">
      {label}
    </span>
  );

  switch (type) {
    case 'job-portal':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 18% 20%, ${accent}55, transparent 52%), radial-gradient(circle at 85% 80%, ${secondaryAccent}44, transparent 55%)`,
            }}
          />
          {/* Mini SaaS Window */}
          <div className="relative z-10 flex h-full flex-col p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-2 font-mono text-[10px] text-white/50">
                  MERN · JWT · RBAC
                </span>
              </div>
              <Briefcase className="h-3.5 w-3.5 text-sky-400" />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {['ADMIN', 'RECRUITER', 'SEEKER'].map((role, i) => (
                <motion.div
                  key={role}
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3.4, delay: i * 0.7, repeat: Infinity }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-center"
                >
                  <div
                    className="mx-auto mb-1.5 h-1.5 w-8 rounded-full"
                    style={{ background: i === 0 ? '#6366f1' : i === 1 ? '#38bdf8' : '#00ff88' }}
                  />
                  <span className="font-mono text-[9px] text-white/80">{role}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-3 space-y-2">
              {[
                { label: '/api/auth/refresh-token', tag: 'JWT 15m/7d', color: '#38bdf8' },
                { label: '/api/applications/shortlist', tag: 'RBAC', color: '#818cf8' },
                { label: 'docker-compose.yml', tag: '3 SERVICES', color: '#00ff88' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px]"
                >
                  <span className="text-white/75 truncate">{row.label}</span>
                  <span
                    className="ml-2 shrink-0 rounded px-1.5 py-0.5 text-[8px] font-semibold"
                    style={{ color: row.color, background: `${row.color}1c` }}
                  >
                    {row.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {badge('Illustrative UI Schematic')}
        </div>
      );

    case 'subsentry':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 80% 15%, ${accent}45, transparent 50%), radial-gradient(circle at 15% 85%, ${secondaryAccent}40, transparent 55%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[10px] text-emerald-400">
                <Radio className="h-3.5 w-3.5 animate-pulse" />
                <span>SIH26025 · ROVER_01</span>
              </div>
              <span className="rounded border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] text-amber-300">
                UART → AWS
              </span>
            </div>

            {/* Simulated rover profile + 3 ultrasonic beams */}
            <svg viewBox="0 0 320 96" className="my-1 w-full h-24" aria-hidden="true">
              <line x1="10" y1="82" x2="310" y2="82" stroke="#ffffff" strokeOpacity="0.14" strokeDasharray="4 4" />
              {/* Mine roof profile */}
              <path
                d="M10 18 Q95 28 160 14 T310 22"
                fill="none"
                stroke="#f59e0b"
                strokeOpacity="0.55"
                strokeWidth="2"
              />
              {/* 3 Ultrasonic beams */}
              {[128, 160, 192].map((x, idx) => (
                <motion.line
                  key={x}
                  x1={x}
                  y1="52"
                  x2={x}
                  y2="20"
                  stroke="#00ff88"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  animate={{ strokeOpacity: [0.25, 0.95, 0.25] }}
                  transition={{ duration: 1.8, delay: idx * 0.25, repeat: Infinity }}
                />
              ))}
              {/* Rover body */}
              <rect x="118" y="52" width="84" height="20" rx="4" fill="#101820" stroke="#00ff88" strokeWidth="1.4" />
              <circle cx="134" cy="75" r="7" fill="#070a0e" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="186" cy="75" r="7" fill="#070a0e" stroke="#38bdf8" strokeWidth="2" />
              <rect x="148" y="45" width="24" height="7" rx="1.5" fill="#f59e0b" fillOpacity="0.8" />
            </svg>

            <div className="grid grid-cols-3 gap-2 font-mono text-[9px]">
              {[
                { label: 'HC-SR04 ×3', val: 'CLEARANCE' },
                { label: 'MPU6050', val: '6-DOF IMU' },
                { label: 'MQ + DHT11', val: 'ATMOS RAW' },
              ].map((s) => (
                <div key={s.label} className="rounded border border-white/10 bg-white/[0.03] px-2 py-1.5">
                  <div className="text-white/80">{s.label}</div>
                  <div className="text-[8px] text-emerald-400/80">{s.val}</div>
                </div>
              ))}
            </div>
          </div>
          {badge('Illustrative Rover Diagram')}
        </div>
      );

    case 'fanguard':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 22% 24%, ${accent}50, transparent 52%), radial-gradient(circle at 82% 78%, ${secondaryAccent}38, transparent 55%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-[10px] text-violet-300">
                <Activity className="h-3.5 w-3.5 text-accent" />
                <span>ESP32 · 100Hz DSP</span>
              </div>
              <span className="rounded border border-violet-400/40 bg-violet-400/15 px-2 py-0.5 font-mono text-[9px] text-violet-200">
                ATOMBERG RD 2
              </span>
            </div>

            {/* Live animated vibration waveform */}
            <svg viewBox="0 0 320 76" className="w-full h-20" aria-hidden="true">
              <defs>
                <linearGradient id="fgWave" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="55%" stopColor="#00ff88" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
              <line x1="0" y1="38" x2="320" y2="38" stroke="#ffffff" strokeOpacity="0.08" />
              <motion.path
                d="M0 38 Q20 28 40 38 T80 38 T120 38 Q138 12 152 62 T184 38 T224 38 Q242 26 260 38 T320 38"
                fill="none"
                stroke="url(#fgWave)"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.4, opacity: 0.7 }}
                animate={{ pathLength: [0.6, 1, 0.8], opacity: [0.7, 1, 0.75] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] text-white/70">
              <span className="rounded bg-white/[0.05] px-2 py-1 border border-white/10">
                RMS BASELINE
              </span>
              <span className="rounded bg-white/[0.05] px-2 py-1 border border-white/10">
                HYSTERESIS
              </span>
              <span className="rounded bg-emerald-400/10 text-emerald-300 px-2 py-1 border border-emerald-400/25">
                POSTGRESQL 15
              </span>
            </div>
          </div>
          {badge('Illustrative Telemetry Visual')}
        </div>
      );

    case 'nexora':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-35"
            style={{
              background: `radial-gradient(circle at 20% 25%, ${accent}48, transparent 50%), radial-gradient(circle at 80% 75%, ${secondaryAccent}45, transparent 55%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold tracking-[0.22em] text-cyan-300">
                NEXORA
              </span>
              <Sparkles className="h-4 w-4 text-purple-300" />
            </div>

            <div className="grid grid-cols-2 gap-2.5 my-2">
              {[
                { label: 'Internships', sub: 'Opportunity Hub' },
                { label: 'Courses', sub: 'Tech Tracks' },
                { label: 'IT Services', sub: 'Solutions' },
                { label: 'Verification', sub: 'Certificates' },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-sm"
                >
                  <div className="font-display text-xs font-semibold text-white">{tile.label}</div>
                  <div className="font-mono text-[9px] text-cyan-300/80">{tile.sub}</div>
                </div>
              ))}
            </div>

            <div className="font-mono text-[9px] text-white/55">
              React · Vite · Tailwind CSS · Framer Motion
            </div>
          </div>
          {badge('Illustrative Platform Visual')}
        </div>
      );

    case 'pick-place':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 75% 20%, ${accent}4d, transparent 50%), radial-gradient(circle at 20% 80%, ${secondaryAccent}33, transparent 55%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-amber-300">
                <Award className="h-3 w-3" /> 2ND PRIZE · UTKARSH 2025
              </span>
              <Cpu className="h-3.5 w-3.5 text-amber-300/70" />
            </div>

            {/* Articulated Robotic Arm SVG */}
            <svg viewBox="0 0 320 110" className="w-full h-28" aria-hidden="true">
              <line x1="20" y1="96" x2="300" y2="96" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.5" />
              {/* Base */}
              <rect x="64" y="80" width="44" height="16" rx="3" fill="#181f26" stroke="#fbbf24" strokeWidth="1.4" />
              <motion.g
                style={{ originX: '86px', originY: '80px' }}
                animate={{ rotate: [-6, 8, -6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Lower arm */}
                <line x1="86" y1="80" x2="132" y2="34" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" />
                {/* Upper arm */}
                <line x1="132" y1="34" x2="210" y2="46" stroke="#00ff88" strokeWidth="5" strokeLinecap="round" />
                {/* Gripper */}
                <path d="M210 46 L224 38 M210 46 L224 54" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="86" cy="80" r="6" fill="#070a0e" stroke="#fbbf24" strokeWidth="2" />
                <circle cx="132" cy="34" r="5" fill="#070a0e" stroke="#00ff88" strokeWidth="2" />
                <circle cx="210" cy="46" r="4" fill="#fbbf24" />
              </motion.g>
              {/* Payload block */}
              <rect x="232" y="76" width="20" height="20" rx="2" fill="#00ff88" fillOpacity="0.22" stroke="#00ff88" strokeWidth="1.2" />
            </svg>

            <div className="font-mono text-[9px] text-white/60">
              BBD University TechExpo · Team Engineering Build
            </div>
          </div>
          {badge('Illustrative Kinematic Graphic')}
        </div>
      );

    case 'attendly':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-28"
            style={{
              background: `radial-gradient(circle at 18% 25%, ${accent}45, transparent 52%), radial-gradient(circle at 82% 80%, ${secondaryAccent}38, transparent 52%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-sky-300">
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="h-3.5 w-3.5" /> FLASK · APSCHEDULER
              </span>
              <span className="text-white/50">SQLite / PostgreSQL</span>
            </div>

            <div className="grid grid-cols-6 gap-1.5 my-2">
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="h-7 rounded border border-white/10"
                  style={{
                    background:
                      i % 5 === 0
                        ? 'rgba(52, 211, 153, 0.28)'
                        : i % 4 === 0
                        ? 'rgba(96, 165, 250, 0.25)'
                        : 'rgba(255, 255, 255, 0.04)',
                  }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between font-mono text-[9px] text-white/65">
              <span className="inline-flex items-center gap-1">
                <GraduationCap className="h-3.5 w-3.5 text-emerald-400" /> Student Records &amp; Class Lists
              </span>
              <span>Private / In Progress</span>
            </div>
          </div>
          {badge('Illustrative Schedule Grid')}
        </div>
      );

    case 'accident-detection':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 25% 30%, ${accent}45, transparent 52%), radial-gradient(circle at 80% 75%, ${secondaryAccent}35, transparent 55%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-rose-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5" /> ESP32 · MPU6050
              </span>
              <span className="text-sky-300">IMPACT MONITOR</span>
            </div>
            <svg viewBox="0 0 280 78" className="w-full h-20" aria-hidden="true">
              <circle cx="140" cy="39" r="30" fill="none" stroke="#fb7185" strokeOpacity="0.35" strokeDasharray="4 4" />
              <circle cx="140" cy="39" r="18" fill="#fb7185" fillOpacity="0.12" stroke="#38bdf8" strokeOpacity="0.55" />
              <motion.path
                d="M15 44 L88 44 L106 38 L120 48 L138 10 L150 68 L164 32 L180 44 L265 44"
                fill="none"
                stroke="#fb7185"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
            </svg>
            <div className="font-mono text-[9px] text-white/60">6-Axis Accelerometer &amp; Gyroscope Prototype</div>
          </div>
          {badge('Illustrative Vector Graphic')}
        </div>
      );

    case 'garbage-robot':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-28"
            style={{
              background: `radial-gradient(circle at 25% 25%, ${accent}45, transparent 52%), radial-gradient(circle at 80% 75%, ${secondaryAccent}35, transparent 52%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-lime-300">
              <span className="inline-flex items-center gap-1.5">
                <Trash2 className="h-3.5 w-3.5" /> AUTONOMOUS SWEEP
              </span>
              <span className="text-white/50">ROBOTICS</span>
            </div>
            <svg viewBox="0 0 280 76" className="w-full h-20" aria-hidden="true">
              <path
                d="M24 18 H250 V38 H30 V58 H250"
                fill="none"
                stroke="#84cc16"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <motion.circle
                r="7"
                fill="#84cc16"
                animate={{ cx: [24, 250, 250, 30], cy: [18, 18, 38, 38] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
            <div className="font-mono text-[9px] text-white/60">Mobile Waste-Collection Robotics Prototype</div>
          </div>
          {badge('Illustrative Path Visual')}
        </div>
      );

    case 'line-follower':
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-28"
            style={{
              background: `radial-gradient(circle at 22% 28%, ${accent}45, transparent 52%), radial-gradient(circle at 78% 72%, ${secondaryAccent}30, transparent 52%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-orange-300">
              <span className="inline-flex items-center gap-1.5">
                <Waypoints className="h-3.5 w-3.5" /> ARDUINO TRACKER
              </span>
              <span className="text-emerald-300">PATH LOOP</span>
            </div>
            <svg viewBox="0 0 280 76" className="w-full h-20" aria-hidden="true">
              <path
                d="M20 56 C70 56, 85 16, 140 16 C195 16, 205 58, 260 40"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.18"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <motion.path
                d="M20 56 C70 56, 85 16, 140 16 C195 16, 205 58, 260 40"
                fill="none"
                stroke="#fb923c"
                strokeWidth="2.5"
                strokeDasharray="10 8"
                animate={{ strokeDashoffset: [0, -36] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
            <div className="font-mono text-[9px] text-white/60">Arduino Closed-Loop Sensor Robotics Build</div>
          </div>
          {badge('Illustrative Track Visual')}
        </div>
      );

    case 'vishwakarma-hub':
    default:
      return (
        <div className={wrapperClass}>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 20% 25%, ${accent}48, transparent 52%), radial-gradient(circle at 80% 75%, ${secondaryAccent}40, transparent 52%)`,
            }}
          />
          <div className="relative z-10 flex h-full flex-col justify-between p-4">
            <div className="flex items-center justify-between font-mono text-[10px] text-purple-300">
              <span className="inline-flex items-center gap-1.5">
                <Store className="h-3.5 w-3.5" /> ARTISAN MARKETPLACE
              </span>
              <span className="rounded border border-amber-400/30 bg-amber-400/10 px-1.5 py-0.5 text-[8px] text-amber-300">
                CONCEPT
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-2">
              {['Handcrafted', 'Creators', 'Direct'].map((word, idx) => (
                <div
                  key={word}
                  className="flex h-16 flex-col items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]"
                >
                  <span
                    className="mb-1.5 h-2 w-2 rounded-full"
                    style={{ background: idx === 0 ? '#c084fc' : idx === 1 ? '#f59e0b' : '#00ff88' }}
                  />
                  <span className="font-mono text-[9px] text-white/80">{word}</span>
                </div>
              ))}
            </div>
            <div className="font-mono text-[9px] text-white/60">Planned Direct Artisan-to-Customer Platform</div>
          </div>
          {badge('Concept Wireframe Visual')}
        </div>
      );
  }
}
