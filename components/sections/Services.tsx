"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  BarChart3,
  Users,
  Cpu,
  Package,
  Link2,
  TrendingUp,
  Cloud,
  Lightbulb,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { fadeInUp, staggerContainer } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Globe,
    title: "Desarrollo Web",
    description:
      "Plataformas web empresariales, portales B2B/B2C, e-commerce y aplicaciones SaaS construidas con las tecnologías más modernas.",
    features: ["Next.js & React", "APIs RESTful", "PWA", "Alta disponibilidad"],
    color: "from-primary to-blue-400",
    glowColor: "rgba(37,99,235,0.15)",
    borderColor: "rgba(37,99,235,0.25)",
    accent: "#2563EB",
  },
  {
    icon: Smartphone,
    title: "Desarrollo Móvil",
    description:
      "Aplicaciones iOS y Android nativas o multiplataforma con experiencias de usuario premium y rendimiento excepcional.",
    features: ["React Native", "iOS & Android", "Offline-first", "Push notifications"],
    color: "from-secondary to-cyan-300",
    glowColor: "rgba(6,182,212,0.15)",
    borderColor: "rgba(6,182,212,0.25)",
    accent: "#06B6D4",
  },
  {
    icon: BarChart3,
    title: "ERP Empresarial",
    description:
      "Sistemas ERP personalizados que integran finanzas, inventario, producción, compras y recursos humanos en una sola plataforma.",
    features: ["Módulos integrados", "Reportería avanzada", "Multi-empresa", "Auditoría completa"],
    color: "from-accent to-purple-400",
    glowColor: "rgba(139,92,246,0.15)",
    borderColor: "rgba(139,92,246,0.25)",
    accent: "#8B5CF6",
  },
  {
    icon: Users,
    title: "CRM Empresarial",
    description:
      "Gestión integral de relaciones con clientes, pipeline de ventas, automatización de marketing y analítica predictiva.",
    features: ["Pipeline de ventas", "Email marketing", "Lead scoring", "Automatización"],
    color: "from-green-500 to-emerald-400",
    glowColor: "rgba(34,197,94,0.15)",
    borderColor: "rgba(34,197,94,0.25)",
    accent: "#22C55E",
  },
  {
    icon: Cpu,
    title: "Automatización",
    description:
      "Automatización de procesos empresariales repetitivos con bots RPA, flujos inteligentes y conectores entre sistemas.",
    features: ["RPA", "n8n / Make", "Webhooks", "Reducción 80% tiempo"],
    color: "from-orange-500 to-red-400",
    glowColor: "rgba(249,115,22,0.15)",
    borderColor: "rgba(249,115,22,0.25)",
    accent: "#F97316",
  },
  {
    icon: Package,
    title: "Odoo",
    description:
      "Implementación, personalización y soporte de Odoo para empresas que necesitan un ERP potente, flexible y escalable.",
    features: ["Implementación completa", "Módulos custom", "Migración datos", "Capacitación"],
    color: "from-violet-500 to-purple-600",
    glowColor: "rgba(124,58,237,0.15)",
    borderColor: "rgba(124,58,237,0.25)",
    accent: "#7C3AED",
  },
  {
    icon: Link2,
    title: "Integraciones API",
    description:
      "Conectamos tus sistemas, plataformas y herramientas a través de integraciones robustas con APIs de terceros.",
    features: ["REST & GraphQL", "Webhooks", "OAuth 2.0", "Middlewares"],
    color: "from-teal-500 to-cyan-400",
    glowColor: "rgba(20,184,166,0.15)",
    borderColor: "rgba(20,184,166,0.25)",
    accent: "#14B8A6",
  },
  {
    icon: TrendingUp,
    title: "Business Intelligence",
    description:
      "Dashboards interactivos, reportería avanzada y analítica de datos que convierten información en decisiones estratégicas.",
    features: ["Power BI / Metabase", "ETL pipelines", "KPI en tiempo real", "Predicciones"],
    color: "from-yellow-500 to-amber-400",
    glowColor: "rgba(234,179,8,0.15)",
    borderColor: "rgba(234,179,8,0.25)",
    accent: "#EAB308",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Infraestructura cloud escalable, CI/CD pipelines, contenedorización y gestión de ambientes en AWS, GCP y Azure.",
    features: ["AWS / GCP", "Docker & K8s", "CI/CD", "99.9% uptime"],
    color: "from-sky-500 to-blue-400",
    glowColor: "rgba(14,165,233,0.15)",
    borderColor: "rgba(14,165,233,0.25)",
    accent: "#0EA5E9",
  },
  {
    icon: Lightbulb,
    title: "Consultoría TI",
    description:
      "Diagnóstico tecnológico, arquitectura de soluciones, hoja de ruta digital y acompañamiento estratégico continuo.",
    features: ["Diagnóstico digital", "Roadmap TI", "Arquitectura", "Mentoría CTO"],
    color: "from-pink-500 to-rose-400",
    glowColor: "rgba(236,72,153,0.15)",
    borderColor: "rgba(236,72,153,0.25)",
    accent: "#EC4899",
  },
];

export function Services() {
  const handleContactClick = () => {
    const element = document.querySelector("#contacto");
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="servicios" className="relative section-padding">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] to-[#0D1220]" />

      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container-custom relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-16">
            <SectionLabel>Servicios</SectionLabel>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Soluciones para cada etapa
              <br />
              <span className="gradient-text-purple">de tu evolución digital</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Desde el diagnóstico hasta la implementación y soporte continuo,
              cubrimos todo el espectro tecnológico que tu empresa necesita.
            </p>
          </motion.div>

          {/* Services grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={fadeInUp}
                custom={index}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative group p-6 rounded-2xl bg-white/[0.02] transition-all duration-300 cursor-default"
                style={{
                  border: `1px solid ${service.borderColor}20`,
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${service.glowColor}, transparent 60%)`,
                    border: `1px solid ${service.borderColor}`,
                  }}
                />

                {/* Icon */}
                <div
                  className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <service.icon className="w-5.5 h-5.5 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-2 relative">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-5 relative">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="relative space-y-1.5 mb-5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs text-slate-500"
                    >
                      <CheckCircle
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: service.accent }}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA link */}
                <button
                  onClick={handleContactClick}
                  className="relative flex items-center gap-1.5 text-xs font-semibold transition-colors group/link"
                  style={{ color: service.accent }}
                >
                  Conocer más
                  <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}

            {/* CTA card */}
            <motion.div
              variants={fadeInUp}
              className="relative p-6 rounded-2xl border border-dashed border-white/[0.1] flex flex-col items-center justify-center text-center gap-4 group hover:border-primary/30 transition-all cursor-pointer min-h-[240px]"
              onClick={handleContactClick}
            >
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-white font-semibold mb-1">
                  ¿Necesitas algo más específico?
                </p>
                <p className="text-xs text-slate-500">
                  Cuéntanos tu desafío y diseñamos la solución
                </p>
              </div>
              <span className="text-xs font-semibold text-primary-400 group-hover:text-primary transition-colors">
                Consultoría personalizada →
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
