interface MarqueeBandProps {
  variant?: 'ivory' | 'champagne';
  reverse?: boolean;
  phrases: string[];
}

export function MarqueeBand({
  variant = 'ivory',
  reverse = false,
  phrases,
}: MarqueeBandProps) {
  const isChampagne = variant === 'champagne';

  return (
    <div
      aria-label="Hotel highlights ticker"
      className={`marquee-wrapper relative overflow-hidden border-y border-[#D8C7AB]/60 py-3 ${
        isChampagne
          ? 'bg-[#E9DFC9]/45 text-[#493020]'
          : 'bg-[#F8F5EF] text-[#393530]'
      }`}
    >
      <div
        className={`flex w-max items-center ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center"
          >
            {phrases.map((phrase, idx) => (
              <div key={`${dupIndex}-${idx}`} className="flex items-center">
                <span className="px-6 text-[11px] font-normal tracking-[0.28em] whitespace-nowrap uppercase sm:px-8">
                  {phrase}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[10px] text-[#A58A61]"
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
