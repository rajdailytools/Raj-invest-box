import React from 'react';
import { FinanceThumbnailVariant } from '../../data/financeTools';
import { SafeImage } from '../SafeImage';

const PHOTO_MAP: Partial<Record<FinanceThumbnailVariant, string>> = {
  'photo-usd-mxn': '/src/assets/images/usd_mxn_converter_hero_1797009571339.jpg',
  'photo-precio-dolar': '/src/assets/images/precio_dolar_mexico_1797009569846.jpg',
  'photo-transfer': '/src/assets/images/money_transfer_us_mx_1797009571325.jpg',
  'photo-historical': '/src/assets/images/historical_fx_charts_1797009572352.jpg',
  'photo-bank': '/src/assets/images/bank_fx_comparison_1797009572379.jpg',
  'photo-multi': '/src/assets/images/multi_currency_global_1797009572669.jpg',
};

interface FinanceThumbnailProps {
  variant: FinanceThumbnailVariant;
  alt: string;
  title?: string;
  aspectClass?: string;
  className?: string;
  eager?: boolean;
}

export function FinanceThumbnail({
  variant,
  alt,
  title = 'RajInvestBox Divisas',
  aspectClass = 'aspect-[4/3]',
  className = '',
  eager = false,
}: FinanceThumbnailProps) {
  const photoSrc = PHOTO_MAP[variant];

  if (photoSrc) {
    return (
      <div className={`relative overflow-hidden bg-[#0E201A] ${aspectClass} ${className}`}>
        <SafeImage
          src={photoSrc}
          alt={alt}
          fallbackTitle={title}
          loading={eager ? 'eager' : 'lazy'}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-gradient-to-br from-[#0B2D22] via-[#085E44] to-[#0E201A] ${aspectClass} ${className}`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`gold-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F1D58A" />
            <stop offset="100%" stopColor="#D6A84F" />
          </linearGradient>
          <linearGradient id={`mint-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10A37F" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#087F5B" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Subtle geometric grid */}
        <g stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1">
          <line x1="0" y1="75" x2="400" y2="75" />
          <line x1="0" y1="150" x2="400" y2="150" />
          <line x1="0" y1="225" x2="400" y2="225" />
          <line x1="100" y1="0" x2="100" y2="300" />
          <line x1="200" y1="0" x2="200" y2="300" />
          <line x1="300" y1="0" x2="300" y2="300" />
        </g>

        {variant === 'svg-mxn-usd' && (
          <g>
            <rect x="44" y="88" width="124" height="124" rx="18" fill="#142820" stroke="#10A37F" strokeWidth="2" />
            <text x="106" y="142" textAnchor="middle" fill="#F1D58A" fontSize="28" fontWeight="700" fontFamily="monospace">MXN</text>
            <text x="106" y="174" textAnchor="middle" fill="#D5E6DF" fontSize="14" fontFamily="sans-serif">Peso Mexicano</text>
            <rect x="232" y="88" width="124" height="124" rx="18" fill="#142820" stroke={`url(#gold-${variant})`} strokeWidth="2" />
            <text x="294" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="700" fontFamily="monospace">USD</text>
            <text x="294" y="174" textAnchor="middle" fill="#D5E6DF" fontSize="14" fontFamily="sans-serif">US Dollar</text>
            <path d="M178 138 H222 M212 128 L222 138 L212 148" stroke="#F1D58A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M222 166 H178 M188 156 L178 166 L188 176" stroke="#10A37F" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {variant === 'svg-fee' && (
          <g>
            <rect x="52" y="64" width="296" height="172" rx="18" fill="#142820" stroke="#1F4D3D" strokeWidth="2" />
            <text x="80" y="106" fill="#F1D58A" fontSize="14" fontWeight="700" fontFamily="monospace">SPREAD + COMISIÓN</text>
            <rect x="80" y="126" width="240" height="22" rx="6" fill="#0B1915" />
            <rect x="80" y="126" width="186" height="22" rx="6" fill="#10A37F" />
            <rect x="266" y="126" width="54" height="22" rx="6" fill={`url(#gold-${variant})`} />
            <text x="80" y="178" fill="#D5E6DF" fontSize="13" fontFamily="sans-serif">Neto Recibido (MXN)</text>
            <text x="320" y="178" textAnchor="end" fill="#F1D58A" fontSize="13" fontWeight="700" fontFamily="monospace">COSTO %</text>
            <line x1="80" y1="198" x2="320" y2="198" stroke="#244C3D" strokeWidth="1.5" />
            <text x="80" y="218" fill="#9AB3A8" fontSize="12" fontFamily="monospace">TASA EFECTIVA REAL</text>
          </g>
        )}

        {variant === 'svg-profit' && (
          <g>
            <path d="M48 228 L120 184 L184 198 L258 122 L348 76 L348 228 Z" fill={`url(#mint-${variant})`} />
            <path d="M48 228 L120 184 L184 198 L258 122 L348 76" stroke={`url(#gold-${variant})`} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="120" cy="184" r="6" fill="#10A37F" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="258" cy="122" r="6" fill="#F1D58A" stroke="#0B1915" strokeWidth="2" />
            <circle cx="348" cy="76" r="7" fill="#F1D58A" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="52" y="54" width="150" height="58" rx="12" fill="#142820" stroke="#1F4D3D" strokeWidth="1.5" />
            <text x="68" y="80" fill="#9AB3A8" fontSize="11" fontFamily="monospace">ROI USD/MXN</text>
            <text x="68" y="102" fill="#F1D58A" fontSize="18" fontWeight="700" fontFamily="monospace">GANANCIA NETA</text>
          </g>
        )}

        {variant === 'svg-percent' && (
          <g>
            <circle cx="200" cy="150" r="88" fill="#142820" stroke="#10A37F" strokeWidth="3" />
            <circle cx="200" cy="150" r="70" fill="none" stroke={`url(#gold-${variant})`} strokeWidth="2" strokeDasharray="8 6" />
            <text x="200" y="148" textAnchor="middle" fill="#F1D58A" fontSize="42" fontWeight="700" fontFamily="monospace">±Δ%</text>
            <text x="200" y="182" textAnchor="middle" fill="#D5E6DF" fontSize="13" fontFamily="monospace">USD / MXN</text>
          </g>
        )}

        {variant === 'svg-comparison' && (
          <g>
            <rect x="56" y="162" width="64" height="74" rx="10" fill="#10A37F" fillOpacity="0.7" />
            <rect x="168" y="114" width="64" height="122" rx="10" fill="#10A37F" />
            <rect x="280" y="72" width="64" height="164" rx="10" fill={`url(#gold-${variant})`} />
            <text x="88" y="256" textAnchor="middle" fill="#D5E6DF" fontSize="13" fontFamily="monospace">1D</text>
            <text x="200" y="256" textAnchor="middle" fill="#D5E6DF" fontSize="13" fontFamily="monospace">7D</text>
            <text x="312" y="256" textAnchor="middle" fill="#F1D58A" fontSize="13" fontWeight="700" fontFamily="monospace">30D</text>
          </g>
        )}

        {variant === 'svg-peso' && (
          <g>
            <circle cx="110" cy="150" r="56" fill="#142820" stroke={`url(#gold-${variant})`} strokeWidth="3" />
            <text x="110" y="156" textAnchor="middle" fill="#F1D58A" fontSize="26" fontWeight="700" fontFamily="monospace">MXN</text>
            {['USD', 'EUR', 'GBP', 'CAD', 'INR'].map((code, i) => (
              <g key={code}>
                <line x1="166" y1="150" x2="238" y2={58 + i * 46} stroke="#10A37F" strokeWidth="2" strokeOpacity="0.8" />
                <rect x="238" y={42 + i * 46} width="104" height="32" rx="8" fill="#142820" stroke="#1F4D3D" strokeWidth="1.5" />
                <text x="290" y={63 + i * 46} textAnchor="middle" fill="#ECF6F2" fontSize="13" fontWeight="700" fontFamily="monospace">
                  {code}
                </text>
              </g>
            ))}
          </g>
        )}

        {variant === 'svg-custom-fx' && (
          <g>
            <rect x="54" y="64" width="292" height="172" rx="18" fill="#142820" stroke="#1F4D3D" strokeWidth="2" />
            <line x1="88" y1="112" x2="312" y2="112" stroke="#285848" strokeWidth="6" strokeLinecap="round" />
            <circle cx="176" cy="112" r="11" fill="#F1D58A" />
            <line x1="88" y1="156" x2="312" y2="156" stroke="#285848" strokeWidth="6" strokeLinecap="round" />
            <circle cx="252" cy="156" r="11" fill="#10A37F" />
            <line x1="88" y1="200" x2="312" y2="200" stroke="#285848" strokeWidth="6" strokeLinecap="round" />
            <circle cx="138" cy="200" r="11" fill="#F1D58A" />
            <text x="88" y="92" fill="#D5E6DF" fontSize="12" fontFamily="monospace">TASA PERSONALIZADA &amp; COMISIÓN</text>
          </g>
        )}

        {variant === 'svg-table' && (
          <g>
            <rect x="50" y="54" width="300" height="192" rx="16" fill="#142820" stroke="#1F4D3D" strokeWidth="2" />
            <rect x="50" y="54" width="300" height="40" rx="16" fill="#087F5B" />
            <text x="86" y="79" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="monospace">USD</text>
            <text x="314" y="79" textAnchor="end" fill="#F1D58A" fontSize="13" fontWeight="700" fontFamily="monospace">MXN · CSV</text>
            {[0, 1, 2, 3].map((row) => (
              <g key={row}>
                <line x1="68" y1={124 + row * 32} x2="332" y2={124 + row * 32} stroke="#23483B" strokeWidth="1" />
                <rect x="76" y={104 + row * 32} width="72" height="10" rx="4" fill="#D5E6DF" fillOpacity="0.65" />
                <rect x="234" y={104 + row * 32} width="90" height="10" rx="4" fill="#10A37F" fillOpacity="0.85" />
              </g>
            ))}
          </g>
        )}

        {variant === 'svg-rate-diff' && (
          <g>
            <rect x="44" y="64" width="136" height="172" rx="16" fill="#142820" stroke="#10A37F" strokeWidth="2" />
            <text x="112" y="104" textAnchor="middle" fill="#9AB3A8" fontSize="12" fontFamily="monospace">TASA A</text>
            <text x="112" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="700" fontFamily="monospace">USD/MXN</text>
            <text x="112" y="196" textAnchor="middle" fill="#10A37F" fontSize="13" fontFamily="monospace">$100 · $10K</text>

            <rect x="220" y="64" width="136" height="172" rx="16" fill="#142820" stroke={`url(#gold-${variant})`} strokeWidth="2" />
            <text x="288" y="104" textAnchor="middle" fill="#F1D58A" fontSize="12" fontFamily="monospace">TASA B</text>
            <text x="288" y="150" textAnchor="middle" fill="#F1D58A" fontSize="24" fontWeight="700" fontFamily="monospace">IMPACTO</text>
            <text x="288" y="196" textAnchor="middle" fill="#D5E6DF" fontSize="13" fontFamily="monospace">Δ MXN</text>

            <circle cx="200" cy="150" r="20" fill="#087F5B" stroke="#F1D58A" strokeWidth="2" />
            <text x="200" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="monospace">VS</text>
          </g>
        )}
      </svg>
    </div>
  );
}
