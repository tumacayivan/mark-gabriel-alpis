import { motion } from "framer-motion";

const experiences = [
  {
    title: "AI Video Editor & AI Content Creator",
    company: "Malaberg",
    period: "2024–2026",
    description:
      "Worked with Malaberg to create AI-generated video content and advertising creatives for e-commerce and direct-to-consumer (DTC) brands. Produced product-focused video ads and UGC-style creatives designed for platforms such as Meta and TikTok, adapting visual storytelling and creative approaches to different products and target audiences. Worked on video creatives for brands including Veila Astaxanthin, Apex Labs, Seora, Nutreva, and Ancient Roots Olive Oil. Experienced in using AI-powered video generation tools combined with traditional editing techniques to develop engaging product presentations, marketing creatives, and performance-driven advertising content.",
  },
  {
    title: "AI Video Editor & AI Content Creator",
    company: "Scentsible",
    period: "2025–2026",
    description:
      "Created AI-generated video content and advertising creatives for Scentsible's product line, focusing on visually engaging product showcases and marketing videos. Utilized AI-powered video generation tools and professional editing techniques to develop compelling product visuals, promotional content, and UGC-style ad creatives tailored for e-commerce marketing. Focused on combining creative storytelling, product presentation, and attention-grabbing visuals to produce content suitable for digital advertising and social media platforms.",
  },
  {
    title: "Video Editor & Social Media Manager",
    company: "Heaven Bound",
    period: "2025–2026",
    description:
      "Video Editor and Social Media Manager for Heaven Bound, responsible for editing music videos, promotional content, and engaging short-form videos for Instagram and other social media platforms. Managed multiple social media accounts, ensuring consistent branding, audience engagement, and content scheduling. Experienced in editing short-form content for artists such as Kolbe and 4KL (Kendrick), creating visually engaging reels and promotional clips optimized for social media growth and audience retention.",
  },
  {
    title: "Video Editor & AI Specialist",
    company: "CAM Production",
    period: "2025–2026",
    description:
      "Video Editor and AI Specialist at CAM Production, specializing in creating cinematic films and high-quality visual content using AI-powered creative tools such as Higgsfield. Experienced in AI-assisted video production, storytelling, visual effects, and editing workflows to produce engaging and modern digital content. Skilled in combining traditional video editing techniques with AI-generated visuals to create cinematic short films, promotional videos, and social media content that align with creative direction and audience engagement goals.",
  },
  {
    title: "Graphic Designer and Video Editor",
    company: "Rovawork Philippines",
    period: "2021–2023",
    description:
      "At Rovawork Philippines, I collaborated with a dynamic creative team to produce engaging video content for corporate clients, marketing initiatives, and digital platforms. My responsibilities centered on transforming raw footage into polished, high-quality visual narratives that reflected client branding and strategic goals.",
  },
  {
    title: "Graphic Designer & Video Editor",
    company: "Freelance (Handled Multiple Clients)",
    period: "2021–Present",
    description:
      "As a freelance video editor, I've partnered with a wide range of clients including content creators, small businesses, marketing agencies, and independent filmmakers. My work centers on producing visually captivating and emotionally resonant videos that align with each client's specific objectives.",
  },
  {
    title: "Graphic Designer, Social Media Manager & Video Editor",
    company: "Next Generation Church (Jesus Culture)",
    period: "2017–2018",
    description:
      "Our mission is to inspire believers worldwide by uniting in faith through powerful and engaging worship experiences. Through our content, we provide opportunities for worship, fellowship, and authentic connection, touching the lives of people from diverse backgrounds.",
  },
  {
    title: "Video Editor",
    company: "Dr Anthony Youn",
    period: "2023–2024",
    description:
      "As a member of the Dr. Youn Show team, I transformed raw conversations and recordings into polished podcast episodes, short-form reels, and engaging social content. My role went beyond simple editing, emphasizing storytelling by shaping the pacing, flow, and visuals to ensure each episode resonated with the audience.",
  },
  {
    title: "Graphic Designer & Video Editor",
    company: "Cavite State University",
    period: "2024–Present",
    description:
      "During my studies, I pursued my passion for video editing and graphic design by contributing to university projects, student events, and freelance work. These opportunities allowed me to blend creativity with technical expertise, producing visuals and multimedia content that enhanced the impact and engagement of various campaigns, events, and projects.",
  },
  {
    title: "Web Designer",
    company: "Exoskill Creatives",
    period: "2024–Present",
    description:
      "At Exoskill Creatives Company, I created and developed websites that were both visually engaging and user-friendly, customized to meet each client's needs. I focused on blending creativity with functionality, ensuring every site offered a smooth user experience while staying true to the client's brand identity.",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-6xl md:text-7xl mb-2">Work Experience</h2>
          <div className="w-16 h-1 forge-rule mb-12" />
        </motion.div>

        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 py-8 border-b border-border/50 last:border-b-0"
            >
              <p className="text-primary font-body text-base tracking-wider">
                {exp.period}
              </p>
              <div>
                <h3 className="font-display text-3xl mb-1">{exp.title}</h3>
                <p className="text-muted-foreground text-base mb-3 font-body">
                  {exp.company}
                </p>
                <p className="text-muted-foreground text-base leading-relaxed font-body">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
