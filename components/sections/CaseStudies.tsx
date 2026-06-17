"use client";

import { motion } from "framer-motion";
import { AlertCircle, Lightbulb, TrendingUp, ExternalLink } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { fadeInUp, staggerContainer } from "@/hooks/useScrollAnimation";

const cases = [
  {
    industry: "Manufactura",
    client: "Grupo Industrial del Sur",
    challenge:
      "Gestión manual de inventarios en 3 plantas de producción con más de 5.000 SKUs, generando pérdidas por obsolescencia y quiebres de stock estimadas en $80M COP mensuales.",
    solution:
      "Implementamos un ERP personalizado con módulos de inventario en tiempo real, alertas predictivas de reabastecimiento y trazabilidad completa del ciclo productivo integrado con su sistema contable.",
    results: [
      { metric: "Reducción de pérdidas", value: "73%", icon: "↓" },
      { metric: "Tiempo de inventario", value: "−65%", icon: "⚡" },
      { metric: "Exactitud del stock", value: "99.2%", icon: "✓" },
    ],
    timeline: "16 semanas",
    tech: ["Python", "Next.js", "PostgreSQL", "Docker", "AWS"],
    color: "from-blue-500/10 to-indigo-500/5",
    accent: "#2563EB",
    tag: "ERP",
  },
  {
    industry: "Servicios Financieros",
    client: "FinanCoop S.A.",
    challenge:
      "Proceso de onboarding de nuevos socios completamente manual tomaba 5-7 días hábiles, con alta tasa de abandono (42%) y riesgo de errores en documentación KYC.",
    solution:
      "Desarrollamos una plataforma de onboarding digital con validación automática de documentos, firma electrónica, flujos de aprobación configurables e integración con centrales de riesgo.",
    results: [
      { metric: "Onboarding reducido a", value: "4 horas", icon: "⏱" },
      { metric: "Tasa de abandono", value: "−78%", icon: "↓" },
      { metric: "Nuevos socios/mes", value: "+180%", icon: "↑" },
    ],
    timeline: "12 semanas",
    tech: ["React", "Node.js", "PostgreSQL", "AWS", "TypeScript"],
    color: "from-cyan-500/10 to-sky-500/5",
    accent: "#06B6D4",
    tag: "Automatización",
  },
  {
    industry: "Distribución y Logística",
    client: "Logística Andina Express",
    challenge:
      "Equipo comercial de 35 personas sin visibilidad centralizada del pipeline de ventas, duplicación de clientes en sistemas desconectados y sin métricas de rendimiento por vendedor.",
    solution:
      "Implementamos Odoo CRM con módulos de ventas, tracking de actividades, dashboards por vendedor, automatización de seguimientos y reportería en tiempo real para gerencia.",
    results: [
      { metric: "Ingresos primer año", value: "+34%", icon: "↑" },
      { metric: "Tiempo por cotización", value: "−55%", icon: "⚡" },
      { metric: "Visibilidad pipeline", value: "100%", icon: "✓" },
    ],
    timeline: "8 semanas",
    tech: ["Odoo", "Python", "PostgreSQL", "Docker"],
    color: "from-purple-500/10 to-violet-500/5",
    accent: "#8B5CF6",
    tag: "CRM / Odoo",
  },
];

export function CaseStudies() {
  const handleContactClick = () => {
    const el = document.querySelector("#contacto");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="casos-de-exito" className="relative section-padding">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19] to-[#0D1220]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="container-custom relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-14">
            <SectionLabel>Casos de Éxito</SectionLabel>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Resultados que hablan
              <br />
              <span className="gradient-text-purple">por sí solos</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
              Empresas reales que transformaron sus operaciones con nuestras
              soluciones tecnológicas y alcanzaron resultados extraordinarios.
            </p>
          </motion.div>

          {/* Case studies */}
          <div className="space-y-6">
            {cases.map((caseStudy, index) => (
              <motion.div
                key={caseStudy.client}
                variants={fadeInUp}
                custom={index}
                className={`relative p-7 lg:p-8 rounded-2xl bg-gradient-to-br ${caseStudy.color} border border-white/[0.06] hover:border-white/[0.12] transition-all group`}
              >
                {/* Tag */}
                <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: `${caseStudy.accent}20`,
                        color: caseStudy.accent,
                        border: `1px solid ${caseStudy.accent}30`,
                      }}
                    >
                      {caseStudy.tag}
                    </span>
                    <span className="text-xs text-slate-500">
                      {caseStudy.industry}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>Implementado en</span>
                    <span
                      className="font-semibold"
                      style={{ color: caseStudy.accent }}
                    >
                      {caseStudy.timeline}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-6">
                  {caseStudy.client}
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Challenge */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="w-4 h-4 text-red-400" />
                      <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">
                        Desafío
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {caseStudy.challenge}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Lightbulb className="w-4 h-4 text-yellow-400" />
                      <span className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">
                        Solución
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {caseStudy.solution}
                    </p>
                  </div>

                  {/* Results */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">
                        Resultados
                      </span>
                    </div>
                    <div className="space-y-3">
                      {caseStudy.results.map((result) => (
                        <div
                          key={result.metric}
                          className="flex items-center justify-between"
                        >
                          <span className="text-xs text-slate-500">
                            {result.metric}
                          </span>
                          <span
                            className="text-sm font-bold"
                            style={{ color: caseStudy.accent }}
                          >
                            {result.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tech tags */}
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/[0.06] flex-wrap">
                  <span className="text-xs text-slate-600">Stack:</span>
                  {caseStudy.tech.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div variants={fadeInUp} className="text-center mt-12">
            <p className="text-slate-400 mb-4 text-sm">
              ¿Tu empresa podría ser nuestro próximo caso de éxito?
            </p>
            <button onClick={handleContactClick} className="btn-primary">
              Hablar con un experto
              <ExternalLink className="w-4 h-4" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
