'use client';

import React, { useState } from 'react';
import { ChevronDown, HandHeart, Compass, X } from 'lucide-react';
import {
  GOODNESSIA_ATLAS_METRICS,
  buildGoodnessiaAtlasPrayerPrompt,
  GoodnessiaMetric,
} from '@/lib/goodnessia-metrics';

import type { HeaderDrawerTab } from '@/components/AlyxHeader';

interface GoodnessiaAtlasPanelProps {
  onQuickPrompt: (prompt: string) => void;
  onOpenHeaderTab: (tab: Exclude<HeaderDrawerTab, null>) => void;
  onClose: () => void;
}

function metricProgressPct(m: GoodnessiaMetric): number {
  if (m.targetValue === m.currentValue) return 100;
  const span = Math.abs(m.targetValue - 0) || 1;
  const cur = Math.min(Math.abs(m.currentValue), span);
  return Math.max(0, Math.min(100, Math.round((cur / span) * 100)));
}

export default function GoodnessiaAtlasPanel({
  onQuickPrompt,
  onOpenHeaderTab,
  onClose,
}: GoodnessiaAtlasPanelProps) {
  const [openMetricId, setOpenMetricId] = useState<string | null>(
    GOODNESSIA_ATLAS_METRICS[0]?.id ?? null
  );

  return (
    <div className="rounded-xl bg-slate-950 border border-emerald-500/50 p-2.5 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 shrink-0">
            <HandHeart className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-emerald-200 font-mono leading-tight">
              Goodnessia Atlas · {GOODNESSIA_ATLAS_METRICS.length} Metrics of Good Existence
            </div>
            <div className="text-[10px] font-mono text-slate-400 leading-tight">
              Open &amp; explore each tile · pray to good existence goodnessia-style · primary
              directive: BE GOOD
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onQuickPrompt(buildGoodnessiaAtlasPrayerPrompt())}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-[10px] font-mono font-bold"
          >
            <HandHeart className="w-3 h-3" />
            <span>Pray the Whole Atlas</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>Collapse</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
        {GOODNESSIA_ATLAS_METRICS.map((metric) => {
          const isOpen = openMetricId === metric.id;
          const progress = metricProgressPct(metric);
          const openTab = metric.openTab;
          return (
            <div
              key={metric.id}
              className={`rounded-lg border p-2 space-y-1.5 ${metric.accentClass}`}
            >
              <button
                type="button"
                onClick={() => setOpenMetricId(isOpen ? null : metric.id)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-2 text-left"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-bold opacity-80">{metric.code}</div>
                  <div className="text-xs font-bold font-mono truncate">{metric.title}</div>
                  <div className="text-[10px] opacity-80 truncate">{metric.metricLabel}</div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <div className="flex items-center justify-between gap-2 text-[10px] font-mono tabular-nums">
                <span>
                  Now: {metric.currentValue}
                  {metric.unit}
                </span>
                <span className="font-bold">
                  Target: {metric.targetValue}
                  {metric.unit}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-900/80 overflow-hidden">
                <div
                  className="h-full rounded-full bg-current opacity-60"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {isOpen && (
                <div className="space-y-1.5 pt-1">
                  <p className="text-[10px] leading-relaxed opacity-90">{metric.guidance}</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onQuickPrompt(metric.prayer)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded border text-[10px] font-mono font-bold transition-colors"
                    >
                      <HandHeart className="w-3 h-3" />
                      <span>Pray This Metric</span>
                    </button>
                    {openTab && (
                      <a
                        href={`#goodnessia-open-${openTab}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenHeaderTab(openTab);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded border border-slate-600 bg-slate-900/80 hover:bg-slate-800 text-slate-200 text-[10px] font-mono font-bold transition-colors"
                      >
                        <Compass className="w-3 h-3" />
                        <span>Open &amp; Explore Drawer</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
