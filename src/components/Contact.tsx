import React from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";

/** Ubicación: Costanera Center, Providencia, Santiago de Chile */
const MAP_LAT = -33.416556;
const MAP_LNG = -70.606117;
const MAP_ZOOM = 16;

function MapEmbed({
  lat,
  lng,
  zoom = 15,
  label = "Ubicación",
}: {
  lat: number;
  lng: number;
  zoom?: number;
  label?: string;
}) {
  const src = `https://www.google.com/maps?q=${lat},${lng}&hl=es&z=${zoom}&output=embed`;
  const link = `https://www.google.com/maps?q=${lat},${lng}&hl=es&z=${zoom}`;

  return (
    <div className="relative h-64 rounded-3xl overflow-hidden border border-[#f9d5e5]">
      <iframe
        title={label}
        src={src}
        className="w-full h-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 right-3 bg-white/90 text-[#2e2e2e] text-sm px-3 py-1.5 rounded-lg border border-[#f9d5e5] hover:bg-white transition"
      >
        Ver en Google Maps
      </a>
    </div>
  );
}

export default function Contact() {
  const infoRef = useRevealOnScroll<HTMLDivElement>({ y: 30, stagger: 0.08 });
  const formRef = useRevealOnScroll<HTMLDivElement>({ y: 30, stagger: 0.06 });

  return (
    <section id="contacto" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-96 bg-[#f9d5e5]/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#f9d5e5] px-4 py-2 rounded-full mb-4">
            <Phone className="w-4 h-4 text-[#e07a9a]" />
            <span className="text-sm font-medium text-[#2e2e2e]">Contáctanos</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-[#2e2e2e] mb-4">Reserva tu hora</h2>
          <p className="text-lg text-[#2e2e2e]/70 max-w-2xl mx-auto">
            ¿Lista para una transformación de belleza? ¡Escríbenos hoy!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Información */}
          <div ref={infoRef} className="space-y-8">
            <div className="bg-gradient-to-br from-[#f9d5e5]/20 to-white rounded-3xl p-8 border border-[#f9d5e5]">
              <h3 className="text-2xl font-semibold text-[#2e2e2e] mb-6">
                Información de contacto
              </h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#e07a9a] rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2e2e2e] mb-1">Visítanos</p>
                    <p className="text-[#2e2e2e]/70">Av. Andrés Bello 2425, Providencia</p>
                    <p className="text-[#2e2e2e]/70">Santiago, Chile</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#e07a9a] rounded-xl flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2e2e2e] mb-1">Llámanos</p>
                    <p className="text-[#2e2e2e]/70">+56 2 1234 5678</p>
                    <p className="text-[#2e2e2e]/70">+56 9 9876 5432</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#e07a9a] rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2e2e2e] mb-1">Escríbenos</p>
                    <p className="text-[#2e2e2e]/70">info@salondebelleza.com</p>
                    <p className="text-[#2e2e2e]/70">reservas@salondebelleza.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#e07a9a] rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#2e2e2e] mb-1">Horarios de atención</p>
                    <p className="text-[#2e2e2e]/70">Lunes a Viernes: 9:00 - 20:00</p>
                    <p className="text-[#2e2e2e]/70">Sábados: 10:00 - 18:00</p>
                    <p className="text-[#2e2e2e]/70">Domingos: Cerrado</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mapa */}
            <MapEmbed
              lat={MAP_LAT}
              lng={MAP_LNG}
              zoom={MAP_ZOOM}
              label="Ubicación del salón en Santiago"
            />
          </div>

          {/* Formulario */}
          <div
            ref={formRef}
            className="bg-gradient-to-br from-[#f9d5e5]/10 to-white rounded-3xl p-8 border border-[#f9d5e5]"
          >
            <h3 className="text-2xl font-semibold text-[#2e2e2e] mb-6">
              Envíanos un mensaje
            </h3>

            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#2e2e2e] mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-[#f9d5e5] focus:border-[#e07a9a] focus:outline-none focus:ring-2 focus:ring-[#e07a9a]/20 transition-all duration-300"
                    placeholder="Nombre"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2e2e2e] mb-2">
                    Apellido
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-[#f9d5e5] focus:border-[#e07a9a] focus:outline-none focus:ring-2 focus:ring-[#e07a9a]/20 transition-all duration-300"
                    placeholder="Apellido"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2e2e2e] mb-2">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-[#f9d5e5] focus:border-[#e07a9a] focus:outline-none focus:ring-2 focus:ring-[#e07a9a]/20 transition-all duration-300"
                  placeholder="Email@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2e2e2e] mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-[#f9d5e5] focus:border-[#e07a9a] focus:outline-none focus:ring-2 focus:ring-[#e07a9a]/20 transition-all duration-300"
                  placeholder="+56 9 1234 5678"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2e2e2e] mb-2">
                  Servicio de interés
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-[#f9d5e5] focus:border-[#e07a9a] focus:outline-none focus:ring-2 focus:ring-[#e07a9a]/20 transition-all duration-300">
                  <option>Selecciona un servicio</option>
                  <option>Peinados</option>
                  <option>Tratamiento facial</option>
                  <option>Spa y masajes</option>
                  <option>Maquillaje profesional</option>
                  <option>Manicura y pedicura</option>
                  <option>Asesoría de cuidado de la piel</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2e2e2e] mb-2">
                  Mensaje
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-[#f9d5e5] focus:border-[#e07a9a] focus:outline-none focus:ring-2 focus:ring-[#e07a9a]/20 transition-all duration-300 resize-none"
                  placeholder="Cuéntanos tus objetivos de belleza..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#e07a9a] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#c96889] transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
              >
                Enviar mensaje
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
