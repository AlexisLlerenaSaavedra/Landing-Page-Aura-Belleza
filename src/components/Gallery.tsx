// import { Camera } from 'lucide-react';

// const galleryImages = [
//   {
//     url: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Peinado y estilismo',
//     category: 'Cabello'
//   },
//   {
//     url: 'https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Tratamiento facial',
//     category: 'Cuidado de la piel'
//   },
//   {
//     url: 'https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Arte en uñas',
//     category: 'Uñas'
//   },
//   {
//     url: 'https://images.pexels.com/photos/3992860/pexels-photo-3992860.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Maquillaje profesional',
//     category: 'Maquillaje'
//   },
//   {
//     url: 'https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Tratamiento de spa',
//     category: 'Spa'
//   },
//   {
//     url: 'https://images.pexels.com/photos/3997987/pexels-photo-3997987.jpeg?auto=compress&cs=tinysrgb&w=600',
//     title: 'Coloración',
//     category: 'Cabello'
//   }
// ];

// export default function Gallery() {
//   return (
//     <section className="py-24 bg-white relative overflow-hidden">
//       {/* Decoración de fondo */}
//       <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#f9d5e5]/30 rounded-full blur-3xl -translate-y-1/2"></div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//         {/* Encabezado de sección */}
//         <div className="text-center mb-16">
//           <div className="inline-flex items-center gap-2 bg-[#f9d5e5] px-4 py-2 rounded-full mb-4">
//             <Camera className="w-4 h-4 text-[#e07a9a]" />
//             <span className="text-sm font-medium text-[#2e2e2e]">Galería</span>
//           </div>
//           <h2 className="text-4xl sm:text-5xl font-bold text-[#2e2e2e] mb-4">
//             Belleza en cada detalle
//           </h2>
//           <p className="text-lg text-[#2e2e2e]/70 max-w-2xl mx-auto">
//             Explorá nuestro portfolio de transformaciones e inspirate para tu próxima visita
//           </p>
//         </div>

//         {/* Grilla de galería */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {galleryImages.map((image, index) => (
//             <div
//               key={index}
//               className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-500"
//             >
//               <img
//                 src={image.url}
//                 alt={image.title}
//                 className="w-full h-full object-cover"
//               />

//               {/* Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-t from-[#2e2e2e] via-[#2e2e2e]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                 <div className="absolute bottom-0 left-0 right-0 p-6">
//                   <span className="inline-block bg-[#e07a9a] text-white text-xs px-3 py-1 rounded-full mb-2">
//                     {image.category}
//                   </span>
//                   <h3 className="text-white text-xl font-semibold">
//                     {image.title}
//                   </h3>
//                 </div>
//               </div>

//               {/* Animación de borde */}
//               <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#e07a9a] rounded-3xl transition-colors duration-300"></div>
//             </div>
//           ))}
//         </div>

//         {/* CTA */}
//         <div className="text-center mt-16">
//           <button className="bg-[#e07a9a] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
//             Ver galería completa
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }
import { Camera } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

const galleryImages = [
  { url: "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Peinado y estilismo", category: "Cabello" },
  { url: "https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Tratamiento facial", category: "Cuidado de la piel" },
  { url: "https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Arte en uñas", category: "Uñas" },
  { url: "https://images.pexels.com/photos/3992860/pexels-photo-3992860.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Maquillaje profesional", category: "Maquillaje" },
  { url: "https://images.pexels.com/photos/3065209/pexels-photo-3065209.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Tratamiento de spa", category: "Spa" },
  { url: "https://images.pexels.com/photos/3997987/pexels-photo-3997987.jpeg?auto=compress&cs=tinysrgb&w=600", title: "Coloración", category: "Cabello" },
];

export default function Gallery() {
  const gridRef = useRevealOnScroll<HTMLDivElement>({ y: 40, stagger: 0.05 });

  return (
    <section id="galeria" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#f9d5e5]/30 rounded-full blur-3xl -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#f9d5e5] px-4 py-2 rounded-full mb-4">
            <Camera className="w-4 h-4 text-[#e07a9a]" />
            <span className="text-sm font-medium text-[#2e2e2e]">Galería</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2e2e2e] mb-4">Belleza en cada detalle</h2>
          <p className="text-lg text-[#2e2e2e]/70 max-w-2xl mx-auto">
            Explora nuestro portfolio de transformaciones e inspírate para tu próxima visita
          </p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-500"
            >
              <img src={image.url} alt={image.title} className="w-full h-full object-cover will-change-transform" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#2e2e2e] via-[#2e2e2e]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-[#e07a9a] text-white text-xs px-3 py-1 rounded-full mb-2">
                    {image.category}
                  </span>
                  <h3 className="text-white text-xl font-semibold">{image.title}</h3>
                </div>
              </div>

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#e07a9a] rounded-3xl transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="bg-[#e07a9a] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
            Ver galería completa
          </button>
        </div>
      </div>
    </section>
  );
}

