import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="bg-[#2e2e2e] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contenido principal del footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Marca */}
          <div>
            
            <Brand variant="light" withWordmark className="mb-4" />
            <p className="text-white/70 leading-relaxed mb-6">
              Elevamos tu belleza con cuidado experto y atención personalizada. Tu camino hacia el brillo comienza acá.
            </p>
            {/* Redes sociales */}
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#e07a9a] transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#e07a9a] transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#e07a9a] transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#e07a9a] transition-colors duration-300"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Sobre nosotros
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Galería
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Testimonios
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Nuestros servicios</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Peinados y estilismo
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Tratamientos faciales
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Spa y masajes
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Maquillaje profesional
                </a>
              </li>
              <li>
                <a href="#" className="text-white/70 hover:text-[#e07a9a] transition-colors duration-300">
                  Cuidado de uñas
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Seguinos en contacto</h3>
            <p className="text-white/70 mb-4">
              Suscribite al newsletter para recibir tips de belleza y ofertas exclusivas.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Tu email"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:border-[#e07a9a] focus:outline-none transition-colors duration-300"
              />
              <button
                type="submit"
                className="w-full bg-[#e07a9a] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#c96889] transition-colors duration-300"
              >
                Suscribirme
              </button>
            </form>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2025 BeautySalon. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/60 hover:text-[#e07a9a] text-sm transition-colors duration-300">
                Política de privacidad
              </a>
              <a href="#" className="text-white/60 hover:text-[#e07a9a] text-sm transition-colors duration-300">
                Términos y condiciones
              </a>
              <a href="#" className="text-white/60 hover:text-[#e07a9a] text-sm transition-colors duration-300">
                Política de cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
