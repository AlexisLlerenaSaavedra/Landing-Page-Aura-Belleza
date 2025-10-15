// import { Award, Users, Heart, Clock } from 'lucide-react';

// const features = [
//   {
//     icon: Award,
//     title: 'Equipo experto',
//     description: 'Profesionales certificados con años de experiencia en belleza y bienestar'
//   },
//   {
//     icon: Users,
//     title: 'Atención personalizada',
//     description: 'Tratamientos a medida según tus necesidades únicas de belleza'
//   },
//   {
//     icon: Heart,
//     title: 'Productos premium',
//     description: 'Solo productos de alta calidad y libres de crueldad para tus tratamientos'
//   },
//   {
//     icon: Clock,
//     title: 'Horarios flexibles',
//     description: 'Agenda conveniente que se adapta a tu ritmo de vida'
//   }
// ];

// export default function About() {
//   return (
//     <section className="py-24 bg-gradient-to-br from-[#f9d5e5]/20 via-white to-[#f9d5e5]/20 relative overflow-hidden">
//       {/* Decoración de fondo */}
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#e07a9a]/10 rounded-full blur-3xl"></div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Izquierda - Imagen */}
//           <div className="relative order-2 lg:order-1">
//             <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
//               <img
//                 src="https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=800"
//                 alt="Equipo del salón de belleza"
//                 className="w-full h-full object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-[#2e2e2e]/60 via-transparent to-transparent"></div>
//             </div>

//             {/* Métrica flotante */}
//             <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-6">
//               <div className="flex items-center gap-4">
//                 <div className="w-16 h-16 bg-[#e07a9a] rounded-full flex items-center justify-center">
//                   <Award className="w-8 h-8 text-white" />
//                 </div>
//                 <div>
//                   <p className="text-2xl font-bold text-[#2e2e2e]">15+</p>
//                   <p className="text-sm text-[#2e2e2e]/60">Años de excelencia</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Derecha - Contenido */}
//           <div className="space-y-8 order-1 lg:order-2">
//             <div>
//               <div className="inline-flex items-center gap-2 bg-[#f9d5e5] px-4 py-2 rounded-full mb-4">
//                 <Heart className="w-4 h-4 text-[#e07a9a]" />
//                 <span className="text-sm font-medium text-[#2e2e2e]">Sobre nosotros</span>
//               </div>
//               <h2 className="text-4xl sm:text-5xl font-bold text-[#2e2e2e] mb-6">
//                 Donde la belleza se encuentra con la excelencia
//               </h2>
//               <p className="text-lg text-[#2e2e2e]/70 leading-relaxed mb-6">
//                 Desde hace más de 15 años, somos el destino de confianza para quienes buscan un servicio excepcional y resultados transformadores. Nuestra pasión es ayudarte a verte y sentirte en tu mejor versión.
//               </p>
//               <p className="text-lg text-[#2e2e2e]/70 leading-relaxed">
//                 Combinamos técnicas de vanguardia con tradiciones que perduran, utilizando solo productos premium y sustentables. Cada persona recibe una atención personalizada en un espacio cálido y sofisticado.
//               </p>
//             </div>

//             {/* Grid de características */}
//             <div className="grid sm:grid-cols-2 gap-6">
//               {features.map((feature, index) => (
//                 <div
//                   key={index}
//                   className="flex gap-4 p-4 bg-white rounded-2xl hover:shadow-lg transition-shadow duration-300"
//                 >
//                   <div className="flex-shrink-0">
//                     <div className="w-12 h-12 bg-[#f9d5e5] rounded-xl flex items-center justify-center">
//                       <feature.icon className="w-6 h-6 text-[#e07a9a]" />
//                     </div>
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-[#2e2e2e] mb-1">
//                       {feature.title}
//                     </h3>
//                     <p className="text-sm text-[#2e2e2e]/60">
//                       {feature.description}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <button className="bg-[#e07a9a] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
//               Conocé nuestra historia
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import { Award, Users, Heart, Clock } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const features = [
  { icon: Award, title: "Equipo experto", description: "Profesionales certificados con años de experiencia en belleza y bienestar" },
  { icon: Users, title: "Atención personalizada", description: "Tratamientos a medida según tus necesidades únicas de belleza" },
  { icon: Heart, title: "Productos premium", description: "Solo productos de alta calidad y libres de crueldad para tus tratamientos" },
  { icon: Clock, title: "Horarios flexibles", description: "Agenda conveniente que se adapta a tu ritmo de vida" },
];

export default function About() {
  const colImgRef = useRevealOnScroll<HTMLDivElement>({ y: 30, stagger: 0.05 });
  const colTextRef = useRevealOnScroll<HTMLDivElement>({ y: 30, stagger: 0.08 });

  return (
    <section id="nosotros" className="py-24 bg-gradient-to-br from-[#f9d5e5]/20 via-white to-[#f9d5e5]/20 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#e07a9a]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Columna imagen */}
          <div ref={colImgRef} className="relative order-2 lg:order-1">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Equipo del salón de belleza"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2e2e2e]/60 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#e07a9a] rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#2e2e2e]">15+</p>
                  <p className="text-sm text-[#2e2e2e]/60">Años de excelencia</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna texto */}
          <div ref={colTextRef} className="space-y-8 order-1 lg:order-2">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#f9d5e5] px-4 py-2 rounded-full mb-4">
                <Heart className="w-4 h-4 text-[#e07a9a]" />
                <span className="text-sm font-medium text-[#2e2e2e]">Sobre nosotros</span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-[#2e2e2e] mb-6">Donde la belleza se encuentra con la excelencia</h2>
              <p className="text-lg text-[#2e2e2e]/70 leading-relaxed mb-6">
                Desde hace más de 15 años, somos el destino de confianza para quienes buscan un servicio excepcional y resultados transformadores. Nuestra pasión es ayudarte a verte y sentirte en tu mejor versión.
              </p>
              <p className="text-lg text-[#2e2e2e]/70 leading-relaxed">
                Combinamos técnicas de vanguardia con tradiciones que perduran, utilizando solo productos premium y sustentables. Cada persona recibe una atención personalizada en un espacio cálido y sofisticado.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4 p-4 bg-white rounded-2xl hover:shadow-lg transition-shadow duration-300">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#f9d5e5] rounded-xl flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-[#e07a9a]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#2e2e2e] mb-1">{feature.title}</h3>
                    <p className="text-sm text-[#2e2e2e]/60">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-[#e07a9a] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
              Conocé nuestra historia
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
