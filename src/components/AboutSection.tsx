import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-display text-6xl md:text-7xl mb-2">About Me</h2>
        <div className="w-16 h-1 forge-rule mb-10" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-5 text-muted-foreground leading-relaxed text-lg"
        >
          <p>
            I'm an AI Content Creator and Video Editor specializing in AI-powered
            e-commerce content and direct-response advertising.
          </p>
          <p>
            I help DTC and e-commerce brands create engaging product videos, UGC-style
            ads, AI-generated creatives, and performance-driven content for Meta and TikTok.
          </p>
          <p>
            My approach combines creative storytelling with direct-response strategies,
            focusing on strong hooks, strategic pacing, audience retention, and compelling
            product presentations.
          </p>
          <p>
            I'm comfortable working with AI-powered video generation tools and professional
            editing software to produce high-quality creatives efficiently. I value fast
            execution, attention to detail, and adapting quickly to creative feedback.
          </p>
          <p className="text-foreground">
            My goal is simple: create content that doesn't just showcase products but makes
            people stop scrolling, understand the value, and take action.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-6"
        >
          {[
            { label: "Location", value: "Cavite, Philippines" },
            { label: "Email", value: "alpismark09@gmail.com" },
            { label: "WhatsApp", value: "+63 993 099 4087" },
            { label: "Website", value: "www.reallygreatsite.com" },
            { label: "Languages", value: "English, Tagalog" },
          ].map((item) => (
            <div key={item.label} className="glass-card p-5">
              <p className="text-primary text-sm uppercase tracking-widest mb-1 font-body">
                {item.label}
              </p>
              <p className="text-foreground text-base font-body">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
