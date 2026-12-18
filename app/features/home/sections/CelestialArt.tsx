function StarSparkle() {
  return (
    <g fill="currentColor">
      <path d="M0-24Q1-2 4-2L19 0Q1 1 1 4L0 24Q-1 1-4 1L-19 0Q-1-1-1-4Z" />
      <path opacity=".75" d="M-9-10 0-1 9-10 1 0 9 10 0 1-9 10-1 0Z" />
    </g>
  );
}

function OrbitalStar() {
  return (
    <g
      transform="translate(393 102) scale(.62)"
      className="orbital-star"
      fill="currentColor"
    >
      <path d="M0-98C3-5 4-4 50 0C4 3 3 6 0 98C-3 6-4 3-50 0C-4-4-3-5 0-98Z" />
      <g className="star-rings">
        {[36, 24, 15].map((radius, index) => (
          <path
            key={radius}
            transform={`translate(0 ${-16 - index * 15}) scale(${radius / 36})`}
            d="M-26 4C-65-7 65-7 26 4C78-9-78-9-26 4Z"
          />
        ))}
      </g>
    </g>
  );
}

function CelestialChain() {
  return (
    <g stroke="currentColor" fill="none" strokeWidth="1.4">
      <path
        className="star-thread"
        pathLength="1"
        d="M73 203Q119 279 196 92M88 192Q147 221 197 94"
      />
      <path strokeDasharray="2 4" d="M73 211V288M115 210V304M182 132V202" />
      <path d="M73 172Q74 191 90 192Q74 193 73 212Q72 193 56 192Q72 191 73 172ZM201 58Q202 78 218 79Q202 80 201 100Q200 80 184 79Q200 78 201 58Z" />
      <path d="m115 303 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" />
      <g fill="currentColor">
        <circle cx="115" cy="246" r="3" />
        <circle cx="182" cy="175" r="2" />
        <circle cx="73" cy="289" r="2" />
        <circle cx="155" cy="174" r="2.5" />
      </g>
    </g>
  );
}

function RingedPlanet() {
  const rings = [162, 168, 173, 181, 185, 198, 202, 205, 214, 228].map(
    (radius, index) => (
      <ellipse
        key={radius}
        rx={radius}
        ry={radius * 0.205}
        strokeWidth={[1, 3, 5, 1, 2, 13, 2, 1, 1, 0.6][index]}
        opacity={[0.5, 0.35, 0.7, 1, 0.6, 0.32, 0.8, 0.95, 0.5, 0.7][index]}
      />
    ),
  );
  return (
    <g transform="translate(251 224) rotate(-23)">
      <defs>
        <radialGradient id="planet-light" cx=".86" cy=".18" r=".9">
          <stop stopColor="var(--text-primary)" />
          <stop offset=".13" stopColor="var(--accent-soft)" />
          <stop offset=".43" stopColor="var(--accent-primary)" />
          <stop offset=".76" stopColor="var(--bg-card-elevated)" />
          <stop offset="1" stopColor="var(--bg-canvas)" />
        </radialGradient>
        <radialGradient id="atmosphere">
          <stop offset=".78" stopColor="var(--accent-azure)" stopOpacity="0" />
          <stop
            offset=".98"
            stopColor="var(--accent-azure)"
            stopOpacity=".32"
          />
          <stop offset="1" stopColor="var(--text-primary)" stopOpacity=".86" />
        </radialGradient>
        <linearGradient id="ring-light">
          <stop stopColor="var(--accent-electric)" />
          <stop offset=".32" stopColor="var(--accent-soft)" />
          <stop offset=".72" stopColor="var(--text-primary)" />
          <stop offset="1" stopColor="var(--accent-azure)" />
        </linearGradient>
        <clipPath id="planet-disc">
          <circle r="131" />
        </clipPath>
        <clipPath id="near-rings">
          <rect x="-235" y="0" width="470" height="60" />
        </clipPath>
        <filter id="cloud-bands" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".009 .13"
            numOctaves="3"
            seed="7"
          />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.25 0 0 0 -.46" />
        </filter>
        <g id="planet-rings" fill="none" stroke="url(#ring-light)">
          {rings}
        </g>
      </defs>
      <use href="#planet-rings" />
      <circle r="131" fill="url(#planet-light)" />
      <g clipPath="url(#planet-disc)">
        <rect
          x="-142"
          y="-142"
          width="284"
          height="284"
          filter="url(#cloud-bands)"
          opacity=".42"
        />
        <path
          d="M-142-38Q0 3 142-38M-142 73Q0 111 142 73"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
          opacity=".1"
        />
        <path
          d="M-142 24Q0 70 142 24"
          fill="none"
          stroke="var(--bg-canvas)"
          strokeWidth="11"
          opacity=".45"
        />
      </g>
      <circle r="131" fill="url(#atmosphere)" />
      <use href="#planet-rings" clipPath="url(#near-rings)" />
      <circle cx="115" cy="172" r="25" fill="url(#planet-light)" />
      <circle cx="115" cy="172" r="25" fill="url(#atmosphere)" />
    </g>
  );
}

export function CelestialArt() {
  return (
    <svg
      className="celestial-art"
      viewBox="0 0 500 440"
      aria-hidden="true"
      focusable="false"
    >
      <RingedPlanet />
      <g transform="translate(13 8) scale(.62)" opacity=".85">
        <CelestialChain />
      </g>
      <OrbitalStar />
      <g className="star-cluster">
        <g transform="translate(417 224)">
          <StarSparkle />
        </g>
        <g transform="translate(391 248) scale(.45)">
          <StarSparkle />
        </g>
        <g transform="translate(95 374) scale(.5)">
          <StarSparkle />
        </g>
        <g transform="translate(255 52) scale(.36)">
          <StarSparkle />
        </g>
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
          d="M455 196h0M435 204h0M403 263h0M438 246h0M152 109h0M244 74h0M292 54h0M97 157h0M142 364h0M362 318h0"
        />
      </g>
    </svg>
  );
}
