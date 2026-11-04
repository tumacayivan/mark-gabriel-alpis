import { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
  /** Extra classes for the outer phone body (e.g. width constraints). */
  className?: string;
  /** Screen aspect ratio. Defaults to a tall phone screen (good for reels). */
  screenClassName?: string;
}

/**
 * An iPhone-style device frame — glossy bezel + notch — that wraps any
 * portfolio media so it reads like it's playing on a real phone.
 * The screen area is `relative`, so absolutely-positioned overlays
 * (hover states, captions) placed among the children work as expected.
 */
const PhoneFrame = ({
  children,
  className = "",
  screenClassName = "aspect-[9/19]",
}: PhoneFrameProps) => (
  <div
    className={`relative rounded-[2.2rem] bg-gradient-to-b from-neutral-600 via-neutral-800 to-neutral-950 p-[3px] shadow-[0_22px_45px_-14px_rgba(0,0,0,0.65)] ring-1 ring-white/10 ${className}`}
  >
    <div className="relative rounded-[2rem] bg-black p-[5px]">
      {/* Notch */}
      <div className="pointer-events-none absolute left-1/2 top-[5px] z-20 flex h-[15px] w-[36%] -translate-x-1/2 items-center justify-center gap-1.5 rounded-b-[0.9rem] bg-black">
        <span className="h-[4px] w-6 rounded-full bg-neutral-800" />
        <span className="h-[4px] w-[4px] rounded-full bg-neutral-700" />
      </div>
      {/* Screen */}
      <div
        className={`relative overflow-hidden rounded-[1.65rem] bg-secondary/20 ${screenClassName}`}
      >
        {children}
      </div>
    </div>
  </div>
);

export default PhoneFrame;
