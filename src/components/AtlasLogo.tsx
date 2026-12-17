export function AtlasLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dimensions =
    size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-8 h-8 sm:w-9 sm:h-9 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-4 h-4 sm:w-5 sm:h-5';
  const gradId = size === 'sm' ? 'atlasGoldSm' : 'atlasGoldMd';

  return (
    <div
      className={`${dimensions} bg-[#0B0B0D] border border-white/12 flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.65)] shrink-0`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSize}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="12" y1="4" x2="12" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="55%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
        </defs>
        <path
          d="M11.15 4.5H12.85L18.65 19.2H15.45L12 10.35L8.55 19.2H5.35L11.15 4.5Z"
          fill={`url(#${gradId})`}
        />
      </svg>
    </div>
  );
}
