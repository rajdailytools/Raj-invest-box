import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Calculator } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CURRENCIES,
  CurrencyCode,
  formatCurrency,
  formatCurrencyCompact,
} from '../utils/currency';
import { useTheme } from '../hooks/useTheme';

interface NumericFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  showSlider?: boolean;
  sliderMax?: number;
  sliderStep?: number;
  helperText?: string;
  error?: string;
}

export function NumericField({
  id,
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  prefix,
  suffix,
  showSlider = true,
  sliderMax,
  sliderStep,
  helperText,
  error,
}: NumericFieldProps) {
  const effectiveSliderMax = sliderMax ?? max ?? 100;
  const effectiveSliderStep = sliderStep ?? step;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="text-sm font-medium text-[#152D27] dark:text-[#ECF6F2]"
        >
          {label}
        </label>
        {helperText && (
          <span className="text-xs text-[#5A6E66] dark:text-[#97AFA5]">{helperText}</span>
        )}
      </div>

      <div className="relative flex items-center">
        {prefix && (
          <span className="absolute left-3.5 text-sm font-financial text-[#5A6E66] dark:text-[#97AFA5] pointer-events-none">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => {
            const raw = e.target.value;
            if (raw === '') {
              onChange(0);
              return;
            }
            const parsed = Number(raw);
            if (Number.isFinite(parsed)) {
              onChange(parsed);
            }
          }}
          className={`w-full h-11 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border text-sm sm:text-[15px] font-financial text-[#152D27] dark:text-[#ECF6F2] focus:outline-none transition-colors ${
            error
              ? 'border-red-500 focus:border-red-600'
              : 'border-[#DCE8E1] dark:border-[#244337] focus:border-[#087F5B] dark:focus:border-[#10A37F]'
          } ${prefix ? 'pl-10' : 'pl-3.5'} ${suffix ? 'pr-12' : 'pr-3.5'}`}
        />
        {suffix && (
          <span className="absolute right-3.5 text-xs sm:text-sm font-financial text-[#5A6E66] dark:text-[#97AFA5] pointer-events-none">
            {suffix}
          </span>
        )}
      </div>

      {showSlider && (
        <input
          type="range"
          aria-label={`${label} slider`}
          min={min}
          max={effectiveSliderMax}
          step={effectiveSliderStep}
          value={Math.min(effectiveSliderMax, Math.max(min, Number.isFinite(value) ? value : min))}
          onChange={(e) => onChange(Number(e.target.value))}
          className="rib-slider"
        />
      )}

      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}

interface CurrencySelectProps {
  value: CurrencyCode;
  onChange: (code: CurrencyCode) => void;
}

export function CurrencySelect({ value, onChange }: CurrencySelectProps) {
  return (
    <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E0EBE4] dark:border-[#213D32]">
      <span className="text-xs font-semibold text-[#5A6E66] dark:text-[#97AFA5]">
        Display Currency
      </span>
      <select
        aria-label="Select currency"
        value={value}
        onChange={(e) => onChange(e.target.value as CurrencyCode)}
        className="h-9 px-3 rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] text-xs sm:text-sm font-medium text-[#152D27] dark:text-[#ECF6F2] focus:outline-none focus:border-[#087F5B]"
      >
        {CURRENCIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.label}
          </option>
        ))}
      </select>
    </div>
  );
}

interface ActionButtonsProps {
  onCalculate?: () => void;
  onReset: () => void;
}

export function FormActionButtons({ onCalculate, onReset }: ActionButtonsProps) {
  return (
    <div className="pt-4 border-t border-[#E0EBE4] dark:border-[#213D32] flex flex-wrap items-center gap-3">
      <button
        type="submit"
        onClick={onCalculate}
        className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#087F5B] hover:bg-[#06694B] dark:bg-[#10A37F] dark:hover:bg-[#0D8E6E] text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
      >
        <Calculator className="w-4 h-4" aria-hidden="true" />
        <span>Calculate</span>
      </button>
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] hover:border-[#087F5B] dark:hover:border-[#F1D58A] text-[#152D27] dark:text-[#ECF6F2] font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
      >
        <RotateCcw className="w-4 h-4" aria-hidden="true" />
        <span>Reset</span>
      </button>
    </div>
  );
}

interface ResultStatProps {
  label: string;
  value: string;
  sublabel?: string;
  emphasis?: 'primary' | 'accent' | 'neutral' | 'danger';
}

export function ResultStat({
  label,
  value,
  sublabel,
  emphasis = 'neutral',
}: ResultStatProps) {
  const valueColor =
    emphasis === 'primary'
      ? 'text-[#087F5B] dark:text-[#10A37F]'
      : emphasis === 'accent'
      ? 'text-[#9A7120] dark:text-[#F1D58A]'
      : emphasis === 'danger'
      ? 'text-red-600 dark:text-red-400'
      : 'text-[#152D27] dark:text-[#ECF6F2]';

  return (
    <div className="p-4 rounded-xl bg-[#F5FAF7] dark:bg-[#0E201A] border border-[#E0EBE4] dark:border-[#213D32]">
      <p className="text-xs font-medium text-[#5A6E66] dark:text-[#97AFA5] mb-1">
        {label}
      </p>
      <p className={`font-financial text-xl sm:text-2xl font-bold tracking-tight break-words ${valueColor}`}>
        {value}
      </p>
      {sublabel && (
        <p className="text-xs text-[#5A6E66] dark:text-[#97AFA5] mt-1">{sublabel}</p>
      )}
    </div>
  );
}

interface ResultUtilityBarProps {
  summaryText: string;
  onDownloadCSV?: () => void;
  downloadLabel?: string;
}

export function ResultUtilityBar({
  summaryText,
  onDownloadCSV,
  downloadLabel = 'Download CSV',
}: ResultUtilityBarProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = summaryText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E0EBE4] dark:border-[#213D32]">
      <span className="text-xs text-[#5A6E66] dark:text-[#97AFA5]">
        Hypothetical projection for planning purposes
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] hover:border-[#087F5B] text-xs font-medium text-[#152D27] dark:text-[#ECF6F2] transition-colors cursor-pointer whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#087F5B] dark:text-[#10A37F]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy Result</span>
            </>
          )}
        </button>

        {onDownloadCSV && (
          <button
            type="button"
            onClick={onDownloadCSV}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#F5FAF7] dark:bg-[#0B1915] border border-[#DCE8E1] dark:border-[#244337] hover:border-[#087F5B] text-xs font-medium text-[#152D27] dark:text-[#ECF6F2] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{downloadLabel}</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function AssumptionsNote({ lines }: { lines: string[] }) {
  return (
    <div className="mt-4 p-4 rounded-xl bg-[#F5FAF7] dark:bg-[#0E201A] border border-[#E0EBE4] dark:border-[#213D32] text-xs text-[#5A6E66] dark:text-[#97AFA5] space-y-1">
      <p className="font-semibold text-[#152D27] dark:text-[#ECF6F2] mb-1">
        Calculation Assumptions
      </p>
      {lines.map((line) => (
        <p key={line}>• {line}</p>
      ))}
    </div>
  );
}

interface GrowthAreaChartProps {
  data: object[];
  xKey: string;
  series: { key: string; name: string; color: string }[];
  currency: CurrencyCode;
  title: string;
}

export function GrowthAreaChart({
  data,
  xKey,
  series,
  currency,
  title,
}: GrowthAreaChartProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#213D32' : '#E0EBE4';
  const tickColor = isDark ? '#97AFA5' : '#5A6E66';

  return (
    <div className="mt-6 pt-5 border-t border-[#E0EBE4] dark:border-[#213D32]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2]">{title}</h3>
        <span className="text-[11px] text-[#5A6E66] dark:text-[#97AFA5]">
          Illustrative projected values
        </span>
      </div>
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <defs>
              {series.map((s) => (
                <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={s.color} stopOpacity={0.28} />
                  <stop offset="95%" stopColor={s.color} stopOpacity={0.02} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey={xKey}
              tick={{ fill: tickColor, fontSize: 11 }}
              axisLine={{ stroke: gridColor }}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v: number | string) => formatCurrencyCompact(Number(v), currency)}
              tick={{ fill: tickColor, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={66}
            />
            <Tooltip
              formatter={(val: unknown, name: unknown) => [
                formatCurrency(Number(val), currency),
                String(name),
              ]}
              contentStyle={{
                backgroundColor: isDark ? '#0E201A' : '#FFFFFF',
                borderColor: isDark ? '#244337' : '#E0EBE4',
                borderRadius: '10px',
                fontSize: '12px',
                color: isDark ? '#ECF6F2' : '#152D27',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            {series.map((s) => (
              <Area
                key={s.key}
                type="monotone"
                dataKey={s.key}
                name={s.name}
                stroke={s.color}
                strokeWidth={2.2}
                fill={`url(#grad-${s.key})`}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

interface SplitDonutChartProps {
  data: { name: string; value: number; color: string }[];
  currency: CurrencyCode;
  title: string;
}

export function SplitDonutChart({ data, currency, title }: SplitDonutChartProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const filtered = data.filter((d) => d.value > 0);

  if (filtered.length === 0) return null;

  return (
    <div className="mt-6 pt-5 border-t border-[#E0EBE4] dark:border-[#213D32]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2]">{title}</h3>
        <span className="text-[11px] text-[#5A6E66] dark:text-[#97AFA5]">
          Illustrative breakdown
        </span>
      </div>
      <div className="w-full h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={filtered}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={56}
              outerRadius={84}
              paddingAngle={2}
            >
              {filtered.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(val: unknown, name: unknown) => [
                formatCurrency(Number(val), currency),
                String(name),
              ]}
              contentStyle={{
                backgroundColor: isDark ? '#0E201A' : '#FFFFFF',
                borderColor: isDark ? '#244337' : '#E0EBE4',
                borderRadius: '10px',
                fontSize: '12px',
                color: isDark ? '#ECF6F2' : '#152D27',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

interface SimpleBarChartProps {
  data: object[];
  xKey: string;
  bars: { key: string; name: string; color: string }[];
  currency?: CurrencyCode;
  title: string;
  valueSuffix?: string;
}

export function SimpleBarChart({
  data,
  xKey,
  bars,
  currency,
  title,
  valueSuffix,
}: SimpleBarChartProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#213D32' : '#E0EBE4';
  const tickColor = isDark ? '#97AFA5' : '#5A6E66';

  return (
    <div className="mt-6 pt-5 border-t border-[#E0EBE4] dark:border-[#213D32]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-sm font-semibold text-[#152D27] dark:text-[#ECF6F2]">{title}</h3>
        <span className="text-[11px] text-[#5A6E66] dark:text-[#97AFA5]">
          Illustrative visualization
        </span>
      </div>
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey={xKey}
              tick={{ fill: tickColor, fontSize: 11 }}
              axisLine={{ stroke: gridColor }}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v: number | string) =>
                currency
                  ? formatCurrencyCompact(Number(v), currency)
                  : `${Number(v)}${valueSuffix ?? ''}`
              }
              tick={{ fill: tickColor, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={64}
            />
            <Tooltip
              formatter={(val: unknown, name: unknown) => [
                currency
                  ? formatCurrency(Number(val), currency, 2)
                  : `${Number(val).toFixed(2)}${valueSuffix ?? ''}`,
                String(name),
              ]}
              contentStyle={{
                backgroundColor: isDark ? '#0E201A' : '#FFFFFF',
                borderColor: isDark ? '#244337' : '#E0EBE4',
                borderRadius: '10px',
                fontSize: '12px',
                color: isDark ? '#ECF6F2' : '#152D27',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            {bars.map((b) => (
              <Bar key={b.key} dataKey={b.key} name={b.name} fill={b.color} radius={[6, 6, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
