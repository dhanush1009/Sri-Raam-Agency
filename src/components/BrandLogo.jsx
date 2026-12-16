export function BrandMark({ className = 'h-12 w-12', padding = 'p-0.5' }) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-xl bg-[#F6F5F0] ${padding} ${className}`}
    >
      <img
        src="/images/sra-logo.jpg"
        alt="Sri Raam Agency SR Logo"
        className="h-full w-full object-contain scale-[1.04]"
      />
    </span>
  )
}

export default function BrandLogo({
  variant = 'light',
  size = 'md',
  showSubtitle = true,
  className = '',
}) {
  const isDarkBg = variant === 'dark'
  const markSizes = {
    sm: 'h-10 w-11',
    md: 'h-12 w-[54px]',
    lg: 'h-14 w-16',
  }
  const titleSizes = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-xl sm:text-2xl',
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`shrink-0 rounded-xl shadow-xs overflow-hidden ${
          isDarkBg
            ? 'ring-1 ring-white/25 bg-[#F6F5F0]'
            : 'ring-1 ring-[#172B4D]/12 bg-[#F6F5F0]'
        }`}
      >
        <BrandMark className={markSizes[size]} />
      </span>
      <span className="flex flex-col text-left">
        <span
          className={`font-[Poppins] font-bold tracking-tight leading-none ${
            titleSizes[size]
          } ${isDarkBg ? 'text-white' : 'text-[#172B4D]'}`}
        >
          SRI RAAM <span className="text-[#F28C28]">AGENCY</span>
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] leading-none ${
              isDarkBg ? 'text-white/75' : 'text-[#172B4D]/65'
            }`}
          >
            Stationery Suppliers &bull; Est. 1982
          </span>
        )}
      </span>
    </span>
  )
}
