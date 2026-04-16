import { useId, useMemo, useState } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
}

export default function BeforeAfterSlider({ beforeImage, afterImage }: BeforeAfterSliderProps) {
  const sliderId = useId();
  const [value, setValue] = useState(50);

  const clipStyle = useMemo(
    () => ({
      clipPath: `inset(0 ${100 - value}% 0 0)`,
    }),
    [value]
  );

  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-glass-lg bg-black/30">
      <div className="relative w-full aspect-[4/3] select-none">
        {/* After image (base) */}
        <img
          src={afterImage}
          alt="Processed"
          className="absolute inset-0 w-full h-full object-contain"
          draggable={false}
        />

        {/* Before image (clipped overlay) */}
        <img
          src={beforeImage}
          alt="Original"
          className="absolute inset-0 w-full h-full object-contain"
          style={clipStyle}
          draggable={false}
        />

        {/* Labels */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/50 text-white text-xs font-medium border border-white/10">
          Original
        </div>
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/50 text-white text-xs font-medium border border-white/10">
          Processed
        </div>

        {/* Divider line + handle */}
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-brand-electric"
          style={{ left: `${value}%`, transform: 'translateX(-1.5px)' }}
          aria-hidden="true"
        />
        <div
          className="absolute top-1/2 w-12 h-12 rounded-full bg-brand-electric/20 border border-brand-electric flex items-center justify-center"
          style={{ left: `${value}%`, transform: 'translate(-50%, -50%)' }}
          aria-hidden="true"
        >
          <div className="w-2 h-2 rounded-full bg-brand-electric" />
        </div>

        {/* Range slider (interactive) */}
        <input
          aria-label="Compare images"
          id={sliderId}
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}
