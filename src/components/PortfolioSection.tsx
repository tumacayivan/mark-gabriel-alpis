import { motion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import GraphicsShowcase from "./GraphicsShowcase";
import VideoShowcase from "./VideoShowcase";

const categories = [
  { title: "Video Edits", description: "Reels, podcasts, montages, music videos, vlogs, TikTok content, and sports highlights." },
  { title: "AI-Generated Videos", description: "Cutting-edge AI-powered video content and creative experiments." },
  { title: "Graphic Design", description: "Branding, social media graphics, marketing materials, and visual storytelling." },
  { title: "Scriptwriting", description: "Engaging scripts for video productions and social media content." },
  { title: "Web Design", description: "User-friendly, visually engaging websites customized to client brand identity." },
  { title: "Certifications & Docs", description: "English proficiency, personality assessment, speed tests, and more." },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="section-padding bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-hero text-sm md:text-base tracking-[0.4em] uppercase mb-3">
            ✦ The Multiverse Of Work ✦
          </p>
          <h2 className="font-hero text-6xl md:text-8xl lg:text-9xl uppercase leading-[0.85] mb-4 text-hero-gradient">
            Portfolio
          </h2>
          <div className="w-24 h-1.5 bg-primary doom-glow-sm mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mb-14 font-body">
            Explore my complete body of work — from video edits and graphic design
            to web projects and certifications — all organized in one place.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((cat, i) => {
            const isGraphicDesign = cat.title === "Graphic Design";
            const CardWrapper = isGraphicDesign ? Link : motion.div;
            const wrapperProps = isGraphicDesign 
              ? { to: "/graphics", className: "block" }
              : {};

            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <CardWrapper
                  {...wrapperProps}
                  className="glass-card p-7 md:p-8 group hover:border-primary hover:-translate-y-1 hover:doom-glow-sm transition-all duration-300 block h-full"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-hero text-2xl md:text-3xl uppercase tracking-wide group-hover:text-primary transition-colors">
                      {cat.title}
                    </h3>
                    {isGraphicDesign && (
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    )}
                  </div>
                  <p className="text-muted-foreground text-base font-body leading-relaxed">
                    {cat.description}
                  </p>
                </CardWrapper>
              </motion.div>
            );
          })}
        </div>

        {/* Video Showcase */}
        <VideoShowcase />

        {/* Graphics Showcase */}
        <GraphicsShowcase />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <a
            href="https://drive.google.com/drive/folders/1-K_ir1dY1wtNaT8qPPF4EMQVQxgMObGZ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-body font-semibold text-base tracking-wider uppercase rounded hover:bg-primary/90 transition-colors"
          >
            View Full Portfolio on Google Drive
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
