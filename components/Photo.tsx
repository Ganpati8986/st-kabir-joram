/* Shows the real photo when `src` is set, otherwise an on-brand placeholder. */
const tones = [
  ["#0B4DA2", "#062A5C"],
  ["#16A085", "#0B4DA2"],
  ["#8E44AD", "#0B4DA2"],
  ["#2980B9", "#10202B"],
];

export default function Photo({
  src, alt, ratio, className = "", rounded = "rounded-md",
}: { src?: string; alt: string; ratio?: string; className?: string; rounded?: string }) {
  const tone = tones[alt.length % tones.length];
  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div role="img" aria-label={alt} className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${tone[0]}, ${tone[1]})` }}>
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden>
            <circle cx="320" cy="70" r="34" fill="#FFB703" opacity=".95" />
            <path d="M0 300V210l60-28 40 18 70-50 60 40 50-24 120 60v74z" fill="#fff" opacity=".1" />
            <g fill="#fff" opacity=".22">
              <rect x="120" y="170" width="160" height="130" />
              <path d="M110 170l90-48 90 48z" />
              <rect x="192" y="96" width="16" height="30" />
            </g>
            <g fill={tone[1]} opacity=".55">
              <rect x="136" y="196" width="22" height="30" />
              <rect x="189" y="196" width="22" height="30" />
              <rect x="242" y="196" width="22" height="30" />
              <rect x="186" y="250" width="28" height="50" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
