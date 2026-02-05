'use client';

import { useEffect, useState } from 'react';
import { GoogleReviews } from 'react-google-reviews';

export default function GoogleReviewsSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Obtén tu Place ID desde: https://developers.google.com/maps/documentation/places/web-service/place-id
  // Busca "Puertas y Armarios Rodil" en Google Maps y copia el Place ID de la URL
  const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || 'ChIJxxxxxxxxxxxxx';

  // Obtiene tu API Key desde: https://console.cloud.google.com/
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY || '';

  if (!apiKey) {
    return (
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p className="text-neutral-600 mb-8">
              Valoración 4.0 de 5 basada en 15 opiniones
            </p>
            <div className="flex justify-center gap-1 mb-8">
              {[...Array(4)].map((_, i) => (
                <svg
                  key={i}
                  className="w-8 h-8 text-accent-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <div className="bg-primary-50 p-8 rounded-xl">
              <p className="text-primary-800 font-medium mb-2">
                ⚠️ Para mostrar las reseñas de Google:
              </p>
              <ol className="text-left text-sm text-primary-700 space-y-2">
                <li>1. Crea un proyecto en Google Cloud Console</li>
                <li>2. Activa Google Places API</li>
                <li>3. Copia tu API Key</li>
                <li>4. Busca tu negocio en Google Maps y copia el Place ID</li>
                <li>5. Añade estas variables a tu archivo <code>.env.local</code>:
                  <pre className="mt-2 bg-white p-3 rounded text-xs overflow-x-auto">
NEXT_PUBLIC_GOOGLE_API_KEY=tu_api_key_aqui
NEXT_PUBLIC_GOOGLE_PLACE_ID=tu_place_id_aqui
                  </pre>
                </li>
              </ol>
              <a
                href="https://console.cloud.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Ir a Google Cloud Console
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
            Reseñas de Google
          </h2>
          <p className="text-neutral-600 mb-12">
            Lo que nuestros clientes dicen de nosotros
          </p>

          {mounted && (
            <div className="flex justify-center">
              <GoogleReviews
                placeId={placeId}
                apiKey={apiKey}
                language="es"
                theme="light"
                layout="portrait"
                variant="badge"
                minRating={4}
                maxRows={3}
              />
            </div>
          )}

          <div className="mt-8">
            <a
              href="https://g.page/r/puertas-y-armarios-rodil/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full font-semibold transition-all hover:shadow-lg"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 18.18 3L12 17.77 7.14 22 2 14.14l5-4.87L8.91 8.26 12 2z" />
              </svg>
              Deja tu Opinión en Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
