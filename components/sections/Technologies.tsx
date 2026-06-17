"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { fadeInUp, staggerContainer } from "@/hooks/useScrollAnimation";

const technologies = [
  {
    name: "Python",
    category: "Backend",
    color: "#3776AB",
    description: "IA, automatización y backends robustos",
  },
  {
    name: "JavaScript",
    category: "Fullstack",
    color: "#F7DF1E",
    description: "El lenguaje universal de la web",
  },
  {
    name: "TypeScript",
    category: "Fullstack",
    color: "#3178C6",
    description: "JavaScript con tipado estático",
  },
  {
    name: "React",
    category: "Frontend",
    color: "#61DAFB",
    description: "UIs declarativas y reactivas",
  },
  {
    name: "Next.js",
    category: "Frontend",
    color: "#FFFFFF",
    description: "SSR, SSG y App Router",
  },
  {
    name: "Node.js",
    category: "Backend",
    color: "#339933",
    description: "APIs y microservicios",
  },
  {
    name: "PostgreSQL",
    category: "Base de Datos",
    color: "#4169E1",
    description: "RDBMS empresarial",
  },
  {
    name: "MySQL",
    category: "Base de Datos",
    color: "#4479A1",
    description: "Base de datos relacional",
  },
  {
    name: "Docker",
    category: "DevOps",
    color: "#2496ED",
    description: "Contenedorización",
  },
  {
    name: "Odoo",
    category: "ERP",
    color: "#714B67",
    description: "ERP open source líder",
  },
  {
    name: "AWS",
    category: "Cloud",
    color: "#FF9900",
    description: "Infraestructura cloud",
  },
  {
    name: "GitHub",
    category: "DevOps",
    color: "#FFFFFF",
    description: "Control de versiones y CI/CD",
  },
];

const categories = [
  "Todos",
  "Backend",
  "Frontend",
  "Fullstack",
  "Base de Datos",
  "DevOps",
  "Cloud",
  "ERP",
];

const techIcons: Record<string, string> = {
  Python: "🐍",
  JavaScript: "⚡",
  TypeScript: "🔷",
  React: "⚛️",
  "Next.js": "▲",
  "Node.js": "🟢",
  PostgreSQL: "🐘",
  MySQL: "🐬",
  Docker: "🐳",
  Odoo: "🔴",
  AWS: "☁️",
  GitHub: "🐙",
};

export function Technologies() {
  return (
    <section id="tecnologias" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-[#0B0F19]" />

      {/* Animated background grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/[0.07] via-transparent to-transparent" />

      <div className="container-custom relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-14">
            <SectionLabel>Tecnologías</SectionLabel>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Stack tecnológico
              <br />
              <span className="gradient-text-blue">de clase empresarial</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Trabajamos con las herramientas más modernas y confiables del
              ecosistema tecnológico para garantizar soluciones escalables y
              mantenibles.
            </p>
          </motion.div>

          {/* Tech grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                variants={fadeInUp}
                custom={index}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="relative group flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.15] cursor-default"
              >
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${tech.color}15, transparent 60%)`,
                  }}
                />

                {/* Category badge */}
                <span className="absolute top-2 right-2 text-[9px] font-mono font-medium text-slate-600 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                  {tech.category}
                </span>

                {/* Icon */}
                <span className="text-3xl">{techIcons[tech.name]}</span>

                {/* Name */}
                <div className="text-center">
                  <p className="text-sm font-semibold text-white group-hover:text-white transition-colors">
                    {tech.name}
                  </p>
                  <p className="text-[11px] text-slate-600 mt-0.5 group-hover:text-slate-500 transition-colors leading-snug">
                    {tech.description}
                  </p>
                </div>

                {/* Dot indicator */}
                <div
                  className="w-1.5 h-1.5 rounded-full opacity-40 group-hover:opacity-100 transition-opacity"
                  style={{ background: tech.color }}
                />
              </motion.div>
            ))}
          </div>

          {/* Additional stacks */}
          <motion.div variants={fadeInUp} className="mt-14">
            <p className="text-center text-sm text-slate-500 mb-6 uppercase tracking-widest font-medium">
              También trabajamos con
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                "React Native",
                "FastAPI",
                "Django",
                "Redis",
                "MongoDB",
                "Kubernetes",
                "Terraform",
                "n8n",
                "Make",
                "Power BI",
                "Metabase",
                "Stripe",
                "Twilio",
                "Firebase",
                "Supabase",
              ].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.05 }}
                  className="tech-badge"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
