// import { Sparkles, Phone } from 'lucide-react';

// export default function Hero() {
//   return (
//     <section className="relative bg-gradient-to-br from-[#f9d5e5] via-[#f9d5e5] to-[#e07a9a] min-h-screen flex items-center overflow-hidden">
//       {/* Elementos decorativos */}
//       <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
//       <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#e07a9a]/20 rounded-full blur-3xl"></div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           {/* Contenido izquierdo */}
//           <div className="text-left space-y-8">
//             <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
//               <Sparkles className="w-4 h-4 text-[#e07a9a]" />
//               <span className="text-sm font-medium text-[#2e2e2e]">Realzá tu belleza natural</span>
//             </div>

//             <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#2e2e2e] leading-tight">
//               Tu camino hacia
//               <span className="block text-[#e07a9a]">Belleza Radiante</span>
//             </h1>

//             <p className="text-lg text-[#2e2e2e]/80 max-w-xl leading-relaxed">
//               Viví tratamientos de belleza de lujo en un ambiente sereno. Nuestro equipo experto se dedica a resaltar tu brillo natural con atención personalizada y servicios premium.
//             </p>

//             <div className="flex flex-wrap gap-4">
//               <button className="group bg-[#e07a9a] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
//                 Reservar turno
//               </button>
//               <button className="group bg-white/90 backdrop-blur-sm text-[#2e2e2e] px-8 py-4 rounded-full font-semibold hover:bg-white transition-all duration-300 shadow-lg flex items-center gap-2">
//                 <Phone className="w-5 h-5" />
//                 Llamanos
//               </button>
//             </div>

//             <div className="flex gap-8 pt-4">
//               <div>
//                 <p className="text-3xl font-bold text-[#e07a9a]">500+</p>
//                 <p className="text-sm text-[#2e2e2e]/70">Clientes satisfechos</p>
//               </div>
//               <div>
//                 <p className="text-3xl font-bold text-[#e07a9a]">15+</p>
//                 <p className="text-sm text-[#2e2e2e]/70">Años de experiencia</p>
//               </div>
//               <div>
//                 <p className="text-3xl font-bold text-[#e07a9a]">98%</p>
//                 <p className="text-sm text-[#2e2e2e]/70">Tasa de satisfacción</p>
//               </div>
//             </div>
//           </div>

//           {/* Contenido derecho - Imagen */}
//           <div className="relative lg:h-[600px] h-[400px]">
//             <div className="absolute inset-0 bg-gradient-to-tr from-[#e07a9a]/20 to-transparent rounded-3xl"></div>
//             <div className="relative h-full bg-white/10 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <img
//                   src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800"
//                   alt="Interior del salón de belleza"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </div>
//             {/* Tarjeta flotante */}
//             <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
//               <div className="flex items-center gap-4">
//                 <div className="w-12 h-12 bg-[#f9d5e5] rounded-full flex items-center justify-center">
//                   <Sparkles className="w-6 h-6 text-[#e07a9a]" />
//                 </div>
//                 <div>
//                   <p className="font-semibold text-[#2e2e2e]">Calidad premium</p>
//                   <p className="text-sm text-[#2e2e2e]/60">Atención profesional</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// Hero.tsx (reemplazá el contenido del componente por este)
import { useEffect, useRef } from "react";
import { Sparkles, Phone } from "lucide-react";
import { gsap } from "../lib/gsap";

export default function Hero() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !root.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-chip", { y: -20, opacity: 0, duration: 0.6 })
        .from(".hero-title-line", { y: 40, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.1")
        .from(".hero-paragraph", { y: 20, opacity: 0, duration: 0.7 }, "-=0.3")
        .from(".hero-cta", { scale: 0.9, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
        .from(".hero-stats > div", { y: 20, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.2");

      // Parallax suave en la imagen derecha
      gsap.to(".hero-image-wrap", {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="inicio"
      ref={root}
      className="relative bg-gradient-to-br from-[#f9d5e5] via-[#f9d5e5] to-[#e07a9a] min-h-screen flex items-center overflow-hidden"
    >
      {/* Elementos decorativos */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#e07a9a]/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenido izquierdo */}
          <div className="text-left space-y-8">
            <div className="hero-chip inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-[#e07a9a]" />
              <span className="text-sm font-medium text-[#2e2e2e]">Realzá tu belleza natural</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#2e2e2e] leading-tight">
              <span className="hero-title-line block">Tu camino hacia</span>
              <span className="hero-title-line block text-[#e07a9a]">Belleza Radiante</span>
            </h1>

            <p className="hero-paragraph text-lg text-[#2e2e2e]/80 max-w-xl leading-relaxed">
              Vive tratamientos de belleza de lujo en un ambiente sereno. Nuestro equipo experto se dedica a resaltar tu brillo natural con atención personalizada y servicios premium.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="hero-cta group bg-[#e07a9a] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                Reservar turno
              </button>
              <button className="hero-cta group bg-white/90 backdrop-blur-sm text-[#2e2e2e] px-8 py-4 rounded-full font-semibold hover:bg-white transition-all duration-300 shadow-lg flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Llamanos
              </button>
            </div>

            <div className="hero-stats flex gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-[#e07a9a]">500+</p>
                <p className="text-sm text-[#2e2e2e]/70">Clientes satisfechos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#e07a9a]">15+</p>
                <p className="text-sm text-[#2e2e2e]/70">Años de experiencia</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#e07a9a]">98%</p>
                <p className="text-sm text-[#2e2e2e]/70">Tasa de satisfacción</p>
              </div>
            </div>
          </div>

          {/* Imagen derecha */}
          <div className="relative lg:h-[600px] h-[400px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#e07a9a]/20 to-transparent rounded-3xl" />
            <div className="hero-image-wrap relative h-full bg-white/10 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Interior del salón de belleza"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Tarjeta flotante */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#f9d5e5] rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[#e07a9a]" />
                </div>
                <div>
                  <p className="font-semibold text-[#2e2e2e]">Calidad premium</p>
                  <p className="text-sm text-[#2e2e2e]/60">Atención profesional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
