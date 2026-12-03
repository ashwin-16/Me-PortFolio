import {
  Activity,
  BellRing,
  CheckCircle2,
  Compass,
  HeartPulse,
  Layers,
  MapPin,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import type { ProjectMockupType } from '../data/resume';

interface ProjectMockupProps {
  type: ProjectMockupType;
}

export function ProjectMockup({ type }: ProjectMockupProps) {
  switch (type) {
    case 'gold-loan':
      return (
        <div className="w-full rounded-xl border border-black/8 bg-white/95 p-3.5 shadow-sm dark:border-white/10 dark:bg-zinc-900/90">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5 dark:border-white/8">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span className="font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-200">
                LOAN-WF // B2B ENGINE
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3 w-3" /> RBAC Active
            </span>
          </div>

          {/* Lifecycle Pipeline */}
          <div className="mt-3 grid grid-cols-4 gap-1.5 text-center">
            {['Onboard', 'Approve', 'Disburse', 'Repay'].map((stage, idx) => (
              <div
                key={stage}
                className={`rounded-lg px-1.5 py-1.5 text-[10px] font-semibold ${
                  idx < 3
                    ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                    : 'bg-zinc-100 text-zinc-500 dark:bg-white/5 dark:text-zinc-400'
                }`}
              >
                {stage}
              </div>
            ))}
          </div>

          {/* Dynamic API Form Preview */}
          <div className="mt-3 space-y-2 rounded-lg bg-zinc-50 p-2.5 dark:bg-white/5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-zinc-500 dark:text-zinc-400">Dynamic Schema</span>
              <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400">
                API Config v18
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-md border border-zinc-200 bg-white px-2 py-1.5 dark:border-white/10 dark:bg-zinc-900">
                <div className="text-[9px] text-zinc-400">Purity Grade</div>
                <div className="text-[11px] font-semibold text-zinc-800 dark:text-zinc-100">22K • Validated</div>
              </div>
              <div className="rounded-md border border-zinc-200 bg-white px-2 py-1.5 dark:border-white/10 dark:bg-zinc-900">
                <div className="text-[9px] text-zinc-400">Disbursal</div>
                <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Approved</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'healthcare':
      return (
        <div className="w-full rounded-xl border border-black/8 bg-white/95 p-3.5 shadow-sm dark:border-white/10 dark:bg-zinc-900/90">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-white/8">
            <div className="flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <span className="font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-200">
                HEALTHCARE // B2B PORTAL
              </span>
            </div>
            <span className="rounded-full bg-teal-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-700 dark:text-teal-300">
              Token #A-042
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['Customers', 'Bookings', 'Appointments', 'Tokens', 'Staff HRMS'].map((mod, idx) => (
              <span
                key={mod}
                className={`rounded-md px-2 py-1 text-[10px] font-medium ${
                  idx === 1
                    ? 'bg-teal-600 text-white'
                    : 'bg-zinc-100 text-zinc-600 dark:bg-white/6 dark:text-zinc-300'
                }`}
              >
                {mod}
              </span>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-zinc-50 p-2 dark:bg-white/5">
              <div className="text-[9px] text-zinc-400">Hospital Booking</div>
              <div className="text-[11px] font-semibold text-zinc-800 dark:text-zinc-100">
                Scheduled • API Sync
              </div>
            </div>
            <div className="rounded-lg bg-zinc-50 p-2 dark:bg-white/5">
              <div className="text-[9px] text-zinc-400">Staff HRMS</div>
              <div className="text-[11px] font-semibold text-teal-600 dark:text-teal-400">
                Active Roster ✓
              </div>
            </div>
          </div>
        </div>
      );

    case 'tourapp':
      return (
        <div className="w-full rounded-xl border border-black/8 bg-white/95 p-3.5 shadow-sm dark:border-white/10 dark:bg-zinc-900/90">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span className="font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-200">
                TOURAPP // DUBAI B2B
              </span>
            </div>
            <span className="rounded-md bg-sky-500/12 px-2 py-0.5 font-mono text-[10px] text-sky-700 dark:text-sky-300">
              Lazy Loaded
            </span>
          </div>

          <div className="mt-3 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600 p-3 text-white">
            <div className="flex items-center justify-between text-[10px] opacity-85">
              <span>UAE B2B Destination</span>
              <span>Auth Guard ✓</span>
            </div>
            <div className="mt-1 font-display text-sm font-bold">Dubai Desert & Marina Pass</div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="rounded bg-white/20 px-2 py-0.5 font-mono">B2B Tier Rate</span>
              <span className="font-semibold">Instant Booking →</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
            <span>Figma Component System</span>
            <span className="font-mono text-zinc-800 dark:text-zinc-200">REST Synced</span>
          </div>
        </div>
      );

    case 'smartbiz':
      return (
        <div className="w-full rounded-xl border border-black/8 bg-white/95 p-3.5 shadow-sm dark:border-white/10 dark:bg-zinc-900/90">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-white/8">
            <div className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-200">
                SMARTBIZ ERP
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
              <TrendingUp className="h-3 w-3" /> Stock Sync
            </span>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {['Inventory', 'Purchase', 'Sales', 'Delivery', 'Approvals'].map((tab, idx) => (
              <span
                key={tab}
                className={`rounded-md px-2 py-1 text-[10px] font-medium ${
                  idx === 0
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-100 text-zinc-600 dark:bg-white/6 dark:text-zinc-300'
                }`}
              >
                {tab}
              </span>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              { k: 'Stock SKUs', v: '1,240' },
              { k: 'Dispatches', v: '98.2%' },
              { k: 'Approvals', v: 'Live API' },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-lg bg-zinc-50 p-2 text-center dark:bg-white/5"
              >
                <div className="font-display text-xs font-bold text-zinc-900 dark:text-white">
                  {item.v}
                </div>
                <div className="text-[9px] text-zinc-500 dark:text-zinc-400">{item.k}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'hrms':
      return (
        <div className="mx-auto w-56 rounded-2xl border-2 border-zinc-800 bg-zinc-950 p-3 text-white shadow-lg dark:border-zinc-700">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-zinc-700" />
          <div className="flex items-center justify-between text-[10px] text-zinc-400">
            <span className="flex items-center gap-1">
              <Smartphone className="h-3 w-3 text-emerald-400" /> React Native
            </span>
            <span className="text-emerald-400">GPS Lock</span>
          </div>
          <div className="mt-2.5 rounded-xl bg-emerald-500/15 p-2.5 ring-1 ring-emerald-500/30">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> Checked In
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] text-zinc-300">
              <MapPin className="h-3 w-3 text-emerald-400" /> Dubai Office • Verified
            </div>
          </div>
          <div className="mt-2.5 flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px]">
            <span className="text-zinc-400">Shift Status</span>
            <span className="font-mono text-emerald-300">Active • iOS/Android</span>
          </div>
        </div>
      );

    case 'accidenteye':
      return (
        <div className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-white shadow-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-rose-400" />
              <span className="font-mono text-[11px] font-semibold text-zinc-100">
                ACCIDENTEYE // ML + IOT
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] text-rose-300">
              <BellRing className="h-3 w-3" /> Firebase Alert
            </span>
          </div>

          <div className="mt-3 flex items-end gap-1.5 h-12 px-1">
            {[35, 50, 42, 68, 45, 88, 60, 40, 74, 52, 92, 58].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-sm ${
                  h > 80 ? 'bg-rose-500' : 'bg-indigo-400/70'
                }`}
              />
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-2 text-[10px]">
            <span className="text-zinc-400">TensorFlow + C++ Sensor</span>
            <span className="font-mono text-emerald-400">Real-Time Telemetry</span>
          </div>
        </div>
      );
  }
}

