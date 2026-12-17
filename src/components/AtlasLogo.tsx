export function AtlasLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const iconSize = size === 'sm' ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8';
  const gradId = size === 'sm' ? 'atlasChampagneSm' : 'atlasChampagneMd';

  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${iconSize} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F3DC9A" />
          <stop offset="50%" stopColor="#D7B263" />
          <stop offset="100%" stopColor="#A97F36" />
        </linearGradient>
      </defs>
      {/* Main architectural A frame with contoured inner cut */}
      <path
        d="M15.8 2.5H20.2L31.6 29.5H26.1L18 9.8L13.1 20.1C11.1 21.1 8.8 22.3 6.8 24.1L15.8 2.5Z"
        fill={`url(#${gradId})`}
      />
      {/* Sweeping S-curve golden crossbar */}
      <path
        d="M4.2 29.5C7.8 24.4 13.6 22.2 19.6 18.4C20.5 17.8 21.2 17.1 21.7 16.4C19.5 21.8 14.2 24.5 9.8 29.5H4.2Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export function AtlasBrandLockup({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const titleClasses =
    size === 'sm'
      ? 'font-sub text-sm font-medium tracking-[0.22em] leading-none text-white'
      : 'font-sub text-base sm:text-lg font-medium tracking-[0.22em] leading-none text-white';

  const subClasses =
    size === 'sm'
      ? 'font-sub text-[7.5px] font-normal tracking-[0.44em] text-[#D7B263]/90 uppercase leading-none mt-1.5'
      : 'font-sub text-[8px] sm:text-[9px] font-normal tracking-[0.46em] text-[#D7B263]/90 uppercase leading-none mt-1.5';

  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <AtlasLogo size={size} />
      <div className="flex flex-col items-start">
        <span className={titleClasses}>ATLAS CLUB</span>
        <span className={subClasses}>INTELLIGENCE</span>
      </div>
    </div>
  );
}
