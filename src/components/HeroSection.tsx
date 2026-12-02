import { motion } from "framer-motion";
import profilePicture from "@/assets/profile-picture.jpg";

const roles = [
  "AI Content Creator",
  "Video Editor",
  "UGC & DTC Ads",
];

const RESUME_URL = "https://drive.google.com/file/d/1J0NBl72uBn_0_FpV1PHobqvbyNLnjdjv/view";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen grid lg:grid-cols-2 overflow-hidden">
      {/* Left column — full-height image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[62vh] lg:h-screen"
      >
        <img
          src={profilePicture}
          alt="Mark Gabriel Alpis"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Emerald/gold forge-light wash */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/25 via-transparent to-accent/25 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent lg:bg-gradient-to-r" />
        {/* Fine ember texture over the image edge */}
        <div className="pointer-events-none absolute inset-0 halftone opacity-20 mix-blend-soft-light" />
      </motion.div>

      {/* Right column — information */}
      <div className="relative z-10 flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-12 forge-bg">
        {/* Etched arcane-ring overlay */}
        <div className="pointer-events-none absolute top-0 right-0 w-72 h-72 forge-corner opacity-70" />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-accent font-regal text-xs md:text-sm tracking-[0.4em] uppercase mb-4 font-bold"
        >
          ◆ The Portfolio Of ◆
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-hero text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[9rem] tracking-tight leading-[0.82] mb-6 uppercase"
        >
          <span className="block text-hero-gradient">Mark</span>
          <span className="block text-hero-gradient">Gabriel</span>
          <span className="block text-gradient text-glow animate-pulse-glow">Alpis</span>
        </motion.h1>

        {/* Movie-style role tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-6"
        >
          {roles.map((role, i) => (
            <span key={role} className="flex items-center gap-3">
              <span className="font-hero text-lg md:text-xl uppercase tracking-wide text-foreground/90">
                {role}
              </span>
              {i < roles.length - 1 && (
                <span className="text-accent text-base leading-none">◆</span>
              )}
            </span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-muted-foreground font-body text-base md:text-lg max-w-xl mb-10 leading-relaxed"
        >
          Specializing in AI E-commerce Content, DTC Advertising, and UGC-Style Video
          Ads for Meta &amp; TikTok. Creating engaging, conversion-focused creatives that
          help e-commerce brands showcase products, capture attention, and drive sales.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#portfolio"
            className="px-8 py-4 bg-primary text-primary-foreground font-hero text-lg tracking-widest uppercase rounded hover:bg-primary/90 transition-all text-center doom-glow hover:scale-[1.03]"
          >
            View Portfolio
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-primary/50 text-foreground font-hero text-lg tracking-widest uppercase rounded hover:border-primary hover:text-primary transition-all text-center hover:scale-[1.03]"
          >
            Get in Touch
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border-2 border-primary/50 text-foreground font-hero text-lg tracking-widest uppercase rounded hover:border-primary hover:text-primary transition-all text-center hover:scale-[1.03]"
          >
            Resume
          </a>
        </motion.div>
      </div>

      {/* Movie-release ticker strip across the bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-primary/30 bg-primary/10 backdrop-blur-sm overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap py-2.5">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8" aria-hidden={dup === 1}>
              {[
                "AI CONTENT",
                "VIDEO EDITING",
                "UGC ADS",
                "DTC ADVERTISING",
                "META & TIKTOK",
                "AI DRAMA",
                "GRAPHIC DESIGN",
              ].map((item) => (
                <span key={item} className="flex items-center gap-8">
                  <span className="font-hero text-sm tracking-[0.25em] uppercase text-primary">
                    {item}
                  </span>
                  <span className="text-accent/70">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
