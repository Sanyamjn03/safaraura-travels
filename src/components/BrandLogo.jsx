import { useId } from 'react';

export default function BrandLogo({ variant = 'badge', className = 'w-full h-full' }) {
  const uid = useId().replace(/:/g, '');
  const goldId = `sa-gold-${uid}`;
  const goldSoftId = `sa-gold-soft-${uid}`;
  const ivoryId = `sa-ivory-${uid}`;
  const noirId = `sa-noir-${uid}`;

  const sharedDefs = (
    <defs>
      <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F0D78C" />
        <stop offset="40%" stopColor="#C59A3D" />
        <stop offset="72%" stopColor="#E3C26B" />
        <stop offset="100%" stopColor="#946B1B" />
      </linearGradient>
      <linearGradient id={goldSoftId} x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9E731D" />
        <stop offset="50%" stopColor="#DFBE67" />
        <stop offset="100%" stopColor="#F6E9BD" />
      </linearGradient>
      <radialGradient id={ivoryId} cx="50%" cy="38%" r="65%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="70%" stopColor="#FDFBF7" />
        <stop offset="100%" stopColor="#F4ECE0" />
      </radialGradient>
      <linearGradient id={noirId} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#26231E" />
        <stop offset="100%" stopColor="#0D0C0B" />
      </linearGradient>
    </defs>
  );

  if (variant === 'full') {
    return (
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="SafarAura Travels logo"
        className={className}
      >
        {sharedDefs}

        {/* Warm Ivory Base */}
        <circle cx="200" cy="200" r="198" fill={`url(#${ivoryId})`} />

        {/* Double Brushed Gold Ring */}
        <circle cx="200" cy="200" r="186" stroke={`url(#${goldId})`} strokeWidth="5.5" />
        <circle cx="200" cy="200" r="175" stroke={`url(#${goldSoftId})`} strokeWidth="1.6" strokeOpacity="0.85" />

        {/* Subtle Globe Silhouette at Top */}
        <g transform="translate(200, 122)" opacity="0.92">
          <clipPath id={`sa-globe-clip-${uid}`}>
            <circle cx="0" cy="0" r="68" />
          </clipPath>
          <circle cx="0" cy="0" r="68" fill="none" stroke={`url(#${noirId})`} strokeWidth="2.4" opacity="0.7" />
          <g clipPath={`url(#sa-globe-clip-${uid})`} stroke={`url(#${goldId})`} strokeWidth="1.2" opacity="0.55">
            <ellipse cx="0" cy="0" rx="28" ry="68" fill="none" />
            <ellipse cx="0" cy="0" rx="52" ry="68" fill="none" />
            <line x1="-68" y1="-26" x2="68" y2="-26" />
            <line x1="-68" y1="0" x2="68" y2="0" />
            <line x1="-68" y1="26" x2="68" y2="26" />
          </g>
          {/* Minimal abstract landmass curves */}
          <g clipPath={`url(#sa-globe-clip-${uid})`} fill={`url(#${noirId})`} opacity="0.78">
            <path d="M-42 -36 C-28 -48 -10 -46 -4 -30 C-10 -18 -20 -12 -18 2 C-16 14 -26 24 -24 38 C-34 30 -38 14 -40 0 C-46 -12 -52 -24 -42 -36 Z" />
            <path d="M12 -40 C28 -48 48 -38 54 -18 C46 -6 32 -2 24 10 C18 2 10 -12 12 -26 C8 -32 8 -36 12 -40 Z" />
            <path d="M22 14 C36 12 46 22 44 36 C34 42 22 36 18 24 Z" />
          </g>
        </g>

        {/* Golden Flight Trail & Sleek Airplane */}
        <path
          d="M118 156 C 165 182, 232 166, 294 114"
          stroke={`url(#${goldId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <g transform="translate(304, 102) rotate(-32)">
          <path
            d="M22 0 L8 -3.5 L-4 -18 L-9 -18 L-3 -3.5 L-15 -2 L-20 -8 L-24 -8 L-21 0 L-24 8 L-20 8 L-15 2 L-3 3.5 L-9 18 L-4 18 L8 3.5 Z"
            fill={`url(#${noirId})`}
          />
        </g>

        {/* Refined Royal Crown tilted gently above S */}
        <g transform="translate(74, 150) rotate(-18)">
          <path
            d="M0 24 L4 6 L16 16 L26 0 L36 16 L48 6 L52 24 Z"
            fill={`url(#${goldId})`}
            stroke="#845F1A"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <rect x="0" y="25" width="52" height="5" rx="2" fill={`url(#${goldId})`} />
          <circle cx="4" cy="4.5" r="2.3" fill="#DFBE67" stroke="#845F1A" strokeWidth="0.6" />
          <circle cx="26" cy="-1.5" r="2.6" fill="#F0D78C" stroke="#845F1A" strokeWidth="0.6" />
          <circle cx="48" cy="4.5" r="2.3" fill="#DFBE67" stroke="#845F1A" strokeWidth="0.6" />
        </g>

        {/* Primary Script/Display Brand Wordmark */}
        <text
          x="200"
          y="214"
          textAnchor="middle"
          fill={`url(#${noirId})`}
          style={{
            fontFamily: '"Playfair Display", Georgia, serif',
            fontStyle: 'italic',
            fontWeight: 600,
            fontSize: '58px',
            letterSpacing: '0.01em',
          }}
        >
          SafarAura
        </text>

        {/* Decorative Golden Swoosh under Wordmark */}
        <path
          d="M92 229 Q 200 246 312 225"
          stroke={`url(#${goldId})`}
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />

        {/* Secondary Uppercase TRAVELS */}
        <text
          x="200"
          y="272"
          textAnchor="middle"
          fill={`url(#${noirId})`}
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 700,
            fontSize: '34px',
            letterSpacing: '0.32em',
          }}
        >
          TRAVELS
        </text>

        {/* Minimal Gold Divider + Diamond */}
        <line x1="108" y1="289" x2="184" y2="289" stroke={`url(#${goldId})`} strokeWidth="1.2" />
        <polygon points="200,283 206,289 200,295 194,289" fill={`url(#${goldId})`} />
        <line x1="216" y1="289" x2="292" y2="289" stroke={`url(#${goldId})`} strokeWidth="1.2" />

        {/* Tagline */}
        <text
          x="200"
          y="314"
          textAnchor="middle"
          fill="#474137"
          style={{
            fontFamily: '"Plus Jakarta Sans", system-ui, sans-serif',
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: '12.5px',
            letterSpacing: '0.18em',
          }}
        >
          Explore • Travel • Discover
        </text>

        {/* Signature Script Bottom */}
        <text
          x="200"
          y="347"
          textAnchor="middle"
          fill={`url(#${goldId})`}
          style={{
            fontFamily: '"Great Vibes", Georgia, serif',
            fontSize: '26px',
          }}
        >
          With SafarAura
        </text>

        {/* Delicate Palm Accent Bottom Left */}
        <g transform="translate(56, 260) scale(0.72)" opacity="0.85">
          <path d="M22 72 Q 20 42 28 18" stroke="#141311" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M28 18 Q 10 10 2 22 Q 14 20 26 22" fill="#141311" />
          <path d="M28 18 Q 18 0 6 4 Q 18 10 28 18" fill="#141311" />
          <path d="M28 18 Q 40 2 52 10 Q 38 14 28 18" fill="#141311" />
          <path d="M28 18 Q 46 18 54 32 Q 40 26 28 22" fill="#141311" />
          <path d="M6 74 Q 26 66 50 74" stroke="#141311" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>

        {/* Subtle Bottom Accent Arc */}
        <path
          d="M158 361 Q 200 370 242 361"
          stroke={`url(#${goldId})`}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  /* Compact Monogram Badge (crisp at 40px–72px in Navbar, Footer & Seal) */
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="SafarAura Travels emblem"
      className={className}
    >
      {sharedDefs}

      {/* Ivory disc */}
      <circle cx="60" cy="60" r="59" fill={`url(#${ivoryId})`} />

      {/* Double gold ring */}
      <circle cx="60" cy="60" r="54" stroke={`url(#${goldId})`} strokeWidth="2.6" />
      <circle cx="60" cy="60" r="49" stroke={`url(#${goldSoftId})`} strokeWidth="0.9" strokeOpacity="0.85" />

      {/* Faint globe meridians behind monogram */}
      <g opacity="0.28" stroke={`url(#${goldId})`} strokeWidth="0.9">
        <circle cx="60" cy="62" r="34" />
        <ellipse cx="60" cy="62" rx="16" ry="34" />
        <line x1="26" y1="62" x2="94" y2="62" />
      </g>

      {/* Tilted crown above S */}
      <g transform="translate(46, 20)">
        <path
          d="M0 13 L2.5 3 L9 8.5 L14 0 L19 8.5 L25.5 3 L28 13 Z"
          fill={`url(#${goldId})`}
          stroke="#845F1A"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
        <rect x="0" y="14" width="28" height="2.8" rx="1.2" fill={`url(#${goldId})`} />
      </g>

      {/* Bold SA Monogram */}
      <text
        x="59"
        y="76"
        textAnchor="middle"
        fill={`url(#${noirId})`}
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: '42px',
          letterSpacing: '-0.04em',
        }}
      >
        SA
      </text>

      {/* Golden curved swoosh + miniature soaring airplane */}
      <path
        d="M28 86 Q 60 95 92 78"
        stroke={`url(#${goldId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        fill="none"
      />
      <g transform="translate(94, 74) rotate(-28) scale(0.45)">
        <path
          d="M22 0 L8 -3.5 L-4 -18 L-9 -18 L-3 -3.5 L-15 -2 L-20 -8 L-24 -8 L-21 0 L-24 8 L-20 8 L-15 2 L-3 3.5 L-9 18 L-4 18 L8 3.5 Z"
          fill={`url(#${noirId})`}
        />
      </g>
    </svg>
  );
}
