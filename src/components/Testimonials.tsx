import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Martínez',
    role: '',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: '¡Amo este salón! El equipo es súper talentoso y el ambiente es muy relajante. Siempre me voy sintiéndome renovada y hermosa.',
    rating: 5
  },
  {
    name: 'Emily Chen',
    role: '',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: 'Me hicieron sentir como una princesa en mi boda. El maquillaje y el peinado quedaron impecables. ¡No podría haber pedido algo mejor!',
    rating: 5
  },
  {
    name: 'Jessica Taylor',
    role: '',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
    text: '¡El mejor salón de la ciudad! Servicio profesional, productos premium y resultados increíbles cada vez. ¡Súper recomendable!',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-gradient-to-br from-[#f9d5e5]/30 via-white to-[#f9d5e5]/30 relative overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#e07a9a]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado de sección */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#f9d5e5] px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 text-[#e07a9a]" />
            <span className="text-sm font-medium text-[#2e2e2e]">Testimonios</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2e2e2e] mb-4">
            Lo que dicen nuestras clientas
          </h2>
          <p className="text-lg text-[#2e2e2e]/70 max-w-2xl mx-auto">
            No te quedes solo con lo que decimos: escuchá a nuestras clientas satisfechas
          </p>
        </div>

        {/* Grilla de testimonios */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 relative"
            >
              {/* Ícono de cita */}
              <div className="absolute top-6 right-6 w-12 h-12 bg-[#f9d5e5] rounded-full flex items-center justify-center opacity-50">
                <Quote className="w-6 h-6 text-[#e07a9a]" />
              </div>

              {/* Calificación */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#e07a9a] text-[#e07a9a]" />
                ))}
              </div>

              {/* Texto */}
              <p className="text-[#2e2e2e]/80 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Info de la clienta */}
              <div className="flex items-center gap-4 pt-6 border-t border-[#f9d5e5]">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-[#f9d5e5]"
                />
                <div>
                  <p className="font-semibold text-[#2e2e2e]">{testimonial.name}</p>
                  <p className="text-sm text-[#2e2e2e]/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Métricas */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-4xl font-bold text-[#e07a9a] mb-2">500+</p>
            <p className="text-[#2e2e2e]/70">Clientes felices</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-[#e07a9a] mb-2">98%</p>
            <p className="text-[#2e2e2e]/70">Satisfacción</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-[#e07a9a] mb-2">15+</p>
            <p className="text-[#2e2e2e]/70">Años de experiencia</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-[#e07a9a] mb-2">25+</p>
            <p className="text-[#2e2e2e]/70">Servicios</p>
          </div>
        </div>
      </div>
    </section>
  );
}
