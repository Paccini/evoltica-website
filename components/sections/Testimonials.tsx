"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { fadeInUp, staggerContainer } from "@/hooks/useScrollAnimation";

const testimonials = [
  {
    name: "Andrés Castellanos",
    role: "Gerente General",
    company: "Grupo Industrial del Sur",
    industry: "Manufactura",
    rating: 5,
    text: "EVOLTICA transformó completamente nuestra gestión de inventarios. Lo que antes nos tomaba días de reconciliación manual ahora funciona en tiempo real. La reducción de pérdidas por obsolescencia ha sido superior al 70% en el primer año. Un equipo que cumple lo que promete.",
    avatar: "AC",
    color: "from-blue-500 to-indigo-600",
  },
  {
    name: "Sandra Morales",
    role: "Directora de Operaciones",
    company: "FinanCoop S.A.",
    industry: "Cooperativa Financiera",
    rating: 5,
    text: "El proceso de onboarding que desarrollaron redujo nuestros tiempos de vinculación de 7 días a menos de 4 horas. Nuestros asociados quedaron encantados y la satisfacción subió 40 puntos. La tecnología que entregaron es robusta, segura y exactamente lo que necesitábamos.",
    avatar: "SM",
    color: "from-cyan-500 to-teal-600",
  },
  {
    name: "Ricardo Peña",
    role: "Director Comercial",
    company: "Logística Andina Express",
    industry: "Transporte y Logística",
    rating: 5,
    text: "Después de implementar Odoo CRM con EVOLTICA, nuestro equipo de ventas tiene visibilidad total del pipeline por primera vez. Las ventas crecieron 34% en el primer año y el tiempo por cotización se redujo a la mitad. Ahora tomamos decisiones con datos, no con intuición.",
    avatar: "RP",
    color: "from-purple-500 to-violet-600",
  },
  {
    name: "Carolina Ríos",
    role: "CEO",
    company: "MedCenter Clínica",
    industry: "Salud",
    rating: 5,
    text: "Necesitábamos digitalizar la historia clínica y la agenda médica de forma urgente. EVOLTICA entregó en tiempo récord y el sistema funciona impecablemente. Nuestros médicos adoptaron la herramienta de inmediato y los pacientes valoran la experiencia digital. Excelente acompañamiento post-implementación.",
    avatar: "CR",
    color: "from-green-500 to-emerald-600",
  },
  {
    name: "Felipe Torres",
    role: "CTO",
    company: "EdTech Colombia",
    industry: "Educación Digital",
    rating: 5,
    text: "Construimos nuestra plataforma LMS con EVOLTICA y el resultado superó expectativas. El sistema soporta 15.000 usuarios concurrentes sin problemas de rendimiento. Su expertise en arquitectura cloud y Next.js fue determinante. Los recomiendo sin reservas para proyectos de alta complejidad técnica.",
    avatar: "FT",
    color: "from-orange-500 to-red-500",
  },
  {
    name: "María Luisa Vargas",
    role: "Gerente de TI",
    company: "Constructora Bolivar",
    industry: "Construcción",
    rating: 5,
    text: "La integración entre nuestro ERP legacy y las nuevas herramientas que desarrollaron fue perfecta. Conectaron sistemas que llevaban años funcionando en silos. El equipo de EVOLTICA tiene un nivel técnico muy alto y, sobre todo, entienden el negocio. No son solo programadores, son socios estratégicos.",
    avatar: "MV",
    color: "from-pink-500 to-rose-600",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < rating ? "fill-yellow-400 text-yellow-400" : "text-slate-700"
          }`}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonios" className="relative section-padding">
      <div className="absolute inset-0 bg-[#0B0F19]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Top glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-14">
            <SectionLabel>Testimonios</SectionLabel>
            <h2 className="text-3xl lg:text-5xl font-bold text-white mt-4 mb-4 tracking-tight">
              Lo que dicen nuestros
              <br />
              <span className="gradient-text-blue">clientes empresariales</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              La satisfacción de nuestros clientes es el mejor indicador de
              nuestro trabajo. Aquí sus palabras.
            </p>
          </motion.div>

          {/* Testimonials grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                variants={fadeInUp}
                custom={index}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="relative p-6 rounded-2xl glass-card group"
              >
                {/* Quote mark */}
                <Quote
                  className="absolute top-5 right-5 w-8 h-8 text-white/[0.04] group-hover:text-primary/10 transition-colors"
                  aria-hidden="true"
                />

                {/* Stars */}
                <div className="mb-4">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Text */}
                <p className="text-sm text-slate-400 leading-relaxed mb-6 relative">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-5 border-t border-white/[0.06]">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center shrink-0`}
                  >
                    <span className="text-xs font-bold text-white">
                      {testimonial.avatar}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {testimonial.role} · {testimonial.company}
                    </p>
                    <span className="inline-block mt-1 text-[10px] text-slate-600 bg-white/[0.04] px-2 py-0.5 rounded-full">
                      {testimonial.industry}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats bar */}
          <motion.div
            variants={fadeInUp}
            className="mt-14 p-6 lg:p-8 rounded-2xl glass border border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 text-center"
          >
            {[
              { value: "4.9/5", label: "Calificación promedio", suffix: "" },
              { value: "+50", label: "Proyectos completados", suffix: "" },
              { value: "99%", label: "Tasa de retención", suffix: "" },
              { value: "0", label: "Proyectos abandonados", suffix: "" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl lg:text-3xl font-black text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
