"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import { Code2, Sparkles, Zap } from "lucide-react";
import { FaHtml5, FaNodeJs, FaPiedPiper, FaReact } from "react-icons/fa6";
import {
  RiBootstrapLine,
  RiNextjsLine,
  RiSupabaseFill,
  RiTailwindCssLine,
} from "react-icons/ri";
import { TbBrandFramerMotion, TbBrandTypescript } from "react-icons/tb";
import { IoLogoFirebase } from "react-icons/io5";
import { PiFileSqlDuotone } from "react-icons/pi";
import { CiTextAlignJustify } from "react-icons/ci";

interface Technology {
  name: string;
  // icon: typeof Code2;
  icon: React.ReactNode;
}

interface TechCategory {
  title: string;
  description: string;
  gradient: string;
  border: string;
  text: string;
  technologies: Technology[];
}

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  // const { scrollYProgress } = useScroll({
  //   target: containerRef,
  //   offset: ["start end", "end start"],
  // });

  const text =
    "I am a Frontend Developer with hands-on experience building modern, responsive, and high-performance web applications. I specialize in React and Next.js, with a strong focus on clean UI, smooth animations, and scalable component architecture. I enjoy turning complex ideas into intuitive user experiences and have worked on real-world projects using Tailwind CSS, Firebase, and Supabase. I care deeply about code quality, performance, and creating interfaces that feel fast and effortless to use.Currently, I am focused on improving my skills, building impactful products, and looking for opportunities where I can contribute as a frontend developer and grow with a passionate team.";
  const words = text.split(" ");

  const techCategories: TechCategory[] = [
    {
      title: "Frontend Stack",
      description: "User-facing experiences",
      gradient: "from-brand-primary/20 to-brand-primary-text/10",
      border: "border-brand-primary-light/30",
      text: "text-brand-primary-text",
      technologies: [
        { name: "React", icon: <FaReact /> },
        { name: "Next.js", icon: <RiNextjsLine /> },
        { name: "TypeScript", icon: <TbBrandTypescript /> },
        { name: "Framer Motion", icon: <TbBrandFramerMotion /> },
        { name: "Tailwind CSS", icon: <RiTailwindCssLine /> },
        { name: "HTML5 & CSS3", icon: <FaHtml5 /> },
        { name: "BootStrap", icon: <RiBootstrapLine /> },
      ],
    },
    {
      title: "Backend & API's",
      description: "Server-side & integrations",
      gradient: "from-brand-secondary/20 to-brand-secondary-text/10",
      border: "border-brand-secondary-light/30",
      text: "text-brand-secondary-text",
      technologies: [
        { name: "Node.js (Basic) ", icon: <FaNodeJs /> },

        { name: "REST APIs", icon: <FaPiedPiper /> },
        { name: "Firebase (Auth)", icon: <IoLogoFirebase /> },
        { name: "Supabase (Auth)", icon: <RiSupabaseFill /> },
      ],
    },
    {
      title: "Database & Storage",
      description: "Data persistence & management",
      gradient: "from-accent-cyan-surface/20 to-accent-cyan-text/10",
      border: "border-accent-cyan/30",
      text: "text-accent-cyan-text",
      technologies: [
        { name: "Supabase", icon: <RiSupabaseFill /> },

        { name: "Firebase Firestore (NoSQL)", icon: <IoLogoFirebase /> },
        { name: "SQL", icon: <PiFileSqlDuotone /> },
      ],
    },
    {
      title: "Tools & Productivity",
      description: "AI-assisted development",
      gradient: "from-accent-pink-surface/20 to-accent-pink-text/10",
      border: "border-accent-pink/30",
      text: "text-accent-pink-text",
      technologies: [
        { name: "ChatGPT", icon: <Sparkles /> },
        { name: "Prompt Engineering", icon: <CiTextAlignJustify /> },
        { name: "GitHub Copilot", icon: <Code2 /> },
        { name: "AI-assisted Debugging", icon: <Sparkles /> },
        { name: "Code Optimization with AI", icon: <Zap /> },
      ],
    },
  ];

  const TechCard = ({
    tech,
    index,
    gradient,
    border,
    iconColor,
  }: {
    tech: Technology;
    index: number;
    gradient: string;
    border: string;
    iconColor: string;
  }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -5, scale: 1.02 }}
        className="group"
      >
        <div className="relative p-4 rounded-lg bg-linear-to-br from-surface-elevated/50 to-surface-card/50 border border-border-subtle/50 overflow-hidden cursor-hover">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-linear-to-br from-border-subtle/30 to-surface-elevated/30" />

          <div className="relative z-10 flex items-center gap-3">
            <div
              className={`p-2 rounded-lg bg-linear-to-br ${gradient} border ${border}`}
            >
              <div className={`w-5 h-5 ${iconColor}`}>
                {tech.icon}
              </div>
            </div>
            <span className="text-text-primary font-medium text-sm">{tech.name}</span>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="about"
      className="relative min-h-screen py-32 px-4"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-text-primary mb-16 "
        >
          About Me
        </motion.h2>

        <div className="mb-32">
          <p className="text-xl md:text-2xl leading-relaxed text-text-muted font-light text-justify">
            {words.map((word, i) => (
              <motion.span key={i} className="inline">
                {word}
                {i < words.length - 1 ? " " : ""}
              </motion.span>
            ))}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className="group"
            >
              <div
                className={`relative rounded-2xl border ${category.border} bg-linear-to-br ${category.gradient} backdrop-blur-sm p-8 overflow-hidden h-full`}
              >
                <div
                  className={`absolute top-0 right-0 w-40 h-40 bg-linear-to-br ${category.gradient} rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-500 -z-10`}
                />

                <div className="mb-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className={`p-3 rounded-lg bg-linear-to-br ${category.gradient} border ${category.border}`}
                    >
                      <Code2 className={`w-6 h-6 ${category.text}`} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-text-primary mb-1">
                        {category.title}
                      </h3>
                      <p className="text-text-muted text-sm">
                        {category.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {category.technologies.map((tech, techIndex) => (
                    <TechCard
                      key={techIndex}
                      tech={tech}
                      index={techIndex}
                      gradient={category.gradient}
                      border={category.border}
                      iconColor={category.text}
                    />
                  ))}
                </div>

                <div className="absolute inset-0 rounded-2xl border border-text-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 p-8 rounded-2xl bg-linear-to-r from-brand-primary-deep/20 via-brand-secondary-deep/20 to-accent-cyan-deep/20 border border-brand-primary-light/20 backdrop-blur-sm"
        >
          <h4 className="text-xl font-bold text-text-primary mb-4">
            Core Competencies
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "Frontend Development",
              "Responsive UI Design",
              "Component-Based Architecture",
              "Performance Optimization",
              "API Integration",
              "Authentication & Authorization",
              "State Management",
              "Modern Web Animations",
            ].map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2 text-text-body"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-linear-to-r from-brand-primary-text to-brand-secondary-text" />
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
