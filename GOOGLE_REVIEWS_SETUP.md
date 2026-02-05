# 📋 Guía para Configurar Reseñas de Google

## Pasos Detallados para Mostrar Reseñas de Google

### Opción 1: React Google Reviews (Recomendado)

#### PASO 1: Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Inicia sesión con tu cuenta de Google
3. Haz clic en "Seleccionar un proyecto" > "Nuevo proyecto"
4. Nombre: `Puertas Rodil Web`
5. Haz clic en "Crear"

#### PASO 2: Activar APIs Necesarias

1. En el menú, ve a **APIs & Services** > **Biblioteca**
2. Busca y activa las siguientes APIs:
   - **Places API** (API de Places)
   - **Maps JavaScript API** (API de JavaScript de Maps)

#### PASO 3: Crear API Key

1. Ve a **APIs & Services** > **Credenciales**
2. Haz clic en **+ Crear credenciales**
3. Selecciona **API key**
4. Nombre: `Puertas Rodil Web Key`
5. **Restriciones de la API Key** (importante):
   - Aplicaciones: Aplicaciones web
   - Sitios web autorizados: `localhost:3002` (y tu dominio de producción)
   - APIs: Places API, Maps JavaScript API
6. Haz clic en **Guardar**

#### PASO 4: Obtener Place ID

1. Ve a [Google Maps](https://www.google.com/maps)
2. Busca: `Puertas y Armarios Rodil Alcalá de Henares`
3. Haz clic en el negocio para abrir la ficha
4. Copia el **Place ID** de la URL o de la sección "Información"
   - El Place ID se ve en la URL: `?pid=ChIJ...`
   - O busca "Place ID" en la sección "Información"

**Place ID probable**: `ChIJxxxxxxxxxxxxx` (debes buscarlo específicamente)

#### PASO 5: Configurar Variables de Entorno

1. Crea el archivo `.env.local` en la raíz del proyecto:
```bash
# Copia desde el ejemplo:
cp .env.local.example .env.local
```

2. Edita `.env.local` y añade:
```env
NEXT_PUBLIC_GOOGLE_API_KEY=tu_api_key_real
NEXT_PUBLIC_GOOGLE_PLACE_ID=tu_place_id_real
```

3. Reinicia el servidor:
```bash
npm run dev
```

### Opción 2: Elfsight Google Reviews (Más Fácil)

#### Pasos:

1. Ve a [Elfsight Google Reviews](https://elfsight.com/google-reviews-widget/)
2. Selecciona el widget que más te guste
3. Configura:
   - Color, tamaño, layout
   - Filtra por valoración mínima
   - Personaliza el diseño
4. Cópia el código HTML proporcionado
5. Pégalo en un componente React:
```tsx
export default function Reviews() {
  return (
    <div className="elfsight-app-xxxxxxxxx"
         data-elfsight-app-params />
  );
}
```

### Opción 3: Manual (Estático)

Si no quieres configurar APIs, muestra las reseñas manualmente:

```tsx
const reviews = [
  {
    name: "Laura",
    rating: 5,
    text: "Me han hecho un armario a medida y ha quedado fenomenal...",
    date: "Mayo 2025",
    profilePhoto: url_de_foto_perfil_google,
  },
  // ... más reseñas
];
```

## 🎯 Componente Creado

El componente [GoogleReviews.tsx](components/GoogleReviews.tsx) ya está listo para usar.

### Características:
- ✅ Usa `react-google-reviews`
- ✅ Muestra hasta 3 reseñas
- ✅ Filtra por valoración mínima de 4 estrellas
- ✅ Muestra instrucciones si no está configurado
- ✅ Enlace para dejar reseña en Google
- ✅ Diseño responsive y adaptado a tus colores

## 📌 Cómo Usarlo

### En la Homepage:
```tsx
import GoogleReviews from '@/components/GoogleReviews';

export default function HomePage() {
  return (
    <>
      {/* Otras secciones... */}

      <GoogleReviews />

      {/* Más secciones... */}
    </>
  );
}
```

### En una página independiente:
```tsx
// app/resenas/page.tsx
import GoogleReviews from '@/components/GoogleReviews';

export default function ResenasPage() {
  return (
    <>
      <GoogleReviews />
    </>
  );
}
```

## 🔗 Enlace Directo para Reseña

El botón "Deja tu Opinión" ya está configurado para ir directamente a Google donde tus clientes pueden dejar reseñas.

## 💡 Recomendaciones

1. **Para desarrollo rápido**: Usa las reseñas manuales que ya tienes en el sitio
2. **Para producción**: Configura Google Places API (opción más profesional)
3. **Para fácil configuración**: Usa Elfsight (más simple pero tiene marca de agua gratis)

## ⚠️ Notas Importantes

- La API de Google tiene cuota gratuita: 0.007 USD por llamada
- Para sitios con poco tráfico, la cuota gratuita es suficiente
- Configura restricciones de API Key por dominio para seguridad
- Nunca commits el archivo `.env.local` con datos reales

## 🚀 Lista de Verificación

- [ ] Proyecto creado en Google Cloud
- [ ] Places API activada
- [ ] Maps JavaScript API activada
- [ ] API Key creada con restricciones
- [ ] Place ID obtenido
- [ ] .env.local configurado
- [ ] Servidor reiniciado
- [ ] Reseñas visibles en el sitio

---

**¿Necesitas ayuda?**
- Documentación oficial: https://developers.google.com/maps
- Soporte react-google-reviews: https://github.com/glebbashinsky/react-google-reviews
