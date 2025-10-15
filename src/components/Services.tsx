import React from "react";
import {
  Scissors,
  Sparkles,
  Heart,
  Star,
  Flower2,
  Palette,
  type LucideIcon,
} from "lucide-react";
// Si usás animaciones, podés mantener tu hook:
// import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  price: string;
};

const services: Service[] = [
  {
    icon: Scissors,
    title: "Peinados y estilismo",
    description:
      "Cortes, coloraciones y peinados para cada ocasión. Transforma tu look con nuestro equipo experto.",
    price: "Desde $24.990",
  },
  {
    icon: Sparkles,
    title: "Tratamientos faciales",
    description:
      "Limpiezas y faciales con productos premium. Recupera tu brillo natural con un cuidado personalizado.",
    price: "Desde $49.900",
  },
  {
    icon: Heart,
    title: "Spa y masajes",
    description:
      "Relájate con masajes de relajación o descontracturantes en un ambiente tranquilo.",
    price: "Desde $39.990",
  },
  {
    icon: Star,
    title: "Maquillaje profesional",
    description:
      "Maquillaje para eventos, sesiones y novias. Luce impecable en tu fecha especial.",
    price: "Desde $35.000",
  },
  {
    icon: Flower2,
    title: "Manicura y pedicura",
    description:
      "Manicura tradicional, permanente y nivelación en gel. Uñas prolijas y con estilo.",
    price: "Desde $12.990",
  },
  {
    icon: Palette,
    title: "Asesoría de cuidado de la piel",
    description:
      "Diagnóstico y plan de skincare a medida según tus objetivos.",
    price: "Desde $25.000",
  },
];

export default function Services() {
  // const gridRef = useRevealOnScroll<HTMLDivElement>({ y: 30, stagger: 0.06 });

  return (
    <section id="servicios" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f9d5e5]/30 rounded-full blur-3xl -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#f9d5e5] px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-[#e07a9a]" />
            <span className="text-sm font-medium text-[#2e2e2e]">
              Nuestros servicios
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2e2e2e] mb-4">
            Tratamientos que transforman
          </h2>
          <p className="text-lg text-[#2e2e2e]/70 max-w-2xl mx-auto">
            Descubre nuestra oferta de servicios pensados para realzar tu belleza natural
          </p>
        </div>

        <div
          // ref={gridRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-[#f9d5e5]/10 rounded-3xl p-8 border border-[#f9d5e5]/50 hover:border-[#e07a9a]/50 transition-all duration-500 hover:shadow-2xl hover:scale-105"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#f9d5e5] to-[#e07a9a]/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-[#e07a9a]" />
                </div>

                <h3 className="text-2xl font-semibold text-[#2e2e2e] mb-3">
                  {service.title}
                </h3>

                <p className="text-[#2e2e2e]/70 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#f9d5e5]">
                  <span className="text-[#e07a9a] font-semibold text-lg">
                    {service.price}
                  </span>
                  <button className="text-[#2e2e2e] font-medium hover:text-[#e07a9a] transition-colors duration-300">
                    Ver más →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <button className="bg-[#e07a9a] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
            Ver todos los servicios
          </button>
        </div>
      </div>
    </section>
  );
}
