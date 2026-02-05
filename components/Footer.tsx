import Link from 'next/link';
import { PhoneIcon, MapPinIcon } from '@/components/Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navigation = {
    company: [
      { name: 'Inicio', href: '/' },
      { name: 'Nosotros', href: '/nosotros' },
      { name: 'Servicios', href: '/servicios' },
      { name: 'Galería', href: '/galeria' },
    ],
    services: [
      { name: 'Puertas', href: '/servicios#puertas' },
      { name: 'Armarios', href: '/servicios#armarios' },
      { name: 'Tarimas', href: '/servicios#tarimas' },
    ],
    legal: [
      { name: 'Aviso Legal', href: '/aviso-legal' },
      { name: 'Política de Privacidad', href: '/privacidad' },
      { name: 'Política de Cookies', href: '/cookies' },
    ],
  };

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img
                src="/images/logo_512.png"
                alt="Puertas Rodil Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="font-bold text-lg">PUERTAS RODIL</h3>
                <p className="text-xs text-neutral-400">Carpintería a medida</p>
              </div>
            </div>
            <p className="text-neutral-400 text-sm mb-4">
              Especialistas en carpintería personalizada en Alcalá de Henares. Diseñamos e instalamos puertas, armarios y tarimas con materiales de primera calidad.
            </p>
            <div className="flex space-x-4">
              <a href="tel:641609822" className="text-neutral-400 hover:text-primary-400 transition-colors">
                <PhoneIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-400">Empresa</h4>
            <ul className="space-y-2">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-neutral-400 hover:text-white transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-400">Servicios</h4>
            <ul className="space-y-2">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-neutral-400 hover:text-white transition-colors text-sm">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-400">Contacto</h4>
            <address className="not-italic text-neutral-400 text-sm space-y-2 mb-4">
              <p className="flex items-start">
                <MapPinIcon className="w-5 h-5 mr-2 flex-shrink-0" />
                <span>Pso. Val 21, 28804<br />Alcalá de Henares, Madrid</span>
              </p>
              <p className="flex items-center">
                <PhoneIcon className="w-5 h-5 mr-2 flex-shrink-0" />
                <a href="tel:641609822" className="hover:text-white transition-colors">641 609 822</a>
              </p>
              <p className="flex items-center">
                <PhoneIcon className="w-5 h-5 mr-2 flex-shrink-0" />
                <a href="tel:918899903" className="hover:text-white transition-colors">918 899 903</a>
              </p>
            </address>

            {/* Google Reviews Badge */}
            <a
              href="https://search.google.com/local/writereview?placeid=ChIJ2WvUGD9JQg0Rp1uFqeiEUmA"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg px-3 py-2 transition-all hover:border-accent-500"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <div className="flex flex-col">
                <span className="text-xs text-neutral-300">Valoración Google</span>
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3 h-3 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs font-semibold">4.7</span>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-neutral-400 text-sm">
              © {currentYear} Puertas y Armarios Rodil. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6">
              {navigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-neutral-400 hover:text-white transition-colors text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
