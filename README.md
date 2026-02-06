# Puertas y Armarios Rodil - Website

Sitio web moderno y responsive para **Puertas y Armarios Rodil**, empresa especializada en carpintería personalizada en Alcalá de Henares.

## 🎨 Diseño y Características

- **Diseño Moderno**: Interfaz limpia, fresca y profesional
- **Paleta de Colores**:
  - Verde deschis (primary): Color principal que transmite frescura y confianza
  - Naranja "peach" (accent): Color de acento cálido y optimista
  - Neutros: Para mantener la claridad y legibilidad
- **Totalmente Responsive**: Adaptado a todos los dispositivos
- **SEO Optimizado**: Metadata optimizada para buscadores
- **Velocidad**: Construido con Next.js 16 para máximo rendimiento

## 🏗️ Stack Tecnológico

- **Framework**: Next.js 16.1.6 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS v4
- **Fonts**: Inter (Google Fonts)
- **Renderizado**: SSR (Server-Side Rendering)

## 📄 Estructura del Sitio

### Páginas Principales

1. **Homepage** (`/`)
   - Hero section con CTA
   - Resumen de servicios
   - Beneficios de elegir RODIL
   - Testimonios de clientes
   - Sección de contacto rápido

2. **Nosotros** (`/nosotros`)
   - Historia de la empresa
   - Timeline de trayectoria
   - Valores corporativos
   - Estadísticas destacadas

3. **Servicios** (`/servicios`)
   - Puertas (interior y exterior)
   - Armarios a medida
   - Tarimas (interior y exterior)
   - Proceso de trabajo
   - Zona de actuación

4. **Galería** (`/galeria`)
   - Portfolio de proyectos
   - Filtros por categoría
   - Proyectos destacados
   - Antes/después

5. **Contacto** (`/contacto`)
   - Formulario de contacto
   - Mapa de Google Maps integrado
   - Información de contacto
   - Horario detallado
   - CTA directo para llamada/email

## 🚀 Instalación y Uso

### Requisitos Previos

- Node.js 18+ instalado
- npm o yarn

### Pasos de Instalación

```bash
# Navegar al directorio del proyecto
cd d:/003-Programming/012_Puertas_Rodil/puertas-rodil-web

# Instalar dependencias (si no está hecho)
npm install

# Ejecutar en modo desarrollo (puerto 3002)
npm run dev

# Compilar para producción
npm run build

# Ejecutar en producción
npm start
```

### URLs

- **Desarrollo**: http://localhost:3002
- **Producción**: Configurar según hosting

## 📂 Estructura de Archivos

```
puertas-rodil-web/
├── app/
│   ├── contacto/
│   │   └── page.tsx          # Página de contacto
│   ├── galeria/
│   │   └── page.tsx          # Página de galería
│   ├── nosotros/
│   │   └── page.tsx          # Página sobre nosotros
│   ├── servicios/
│   │   └── page.tsx          # Página de servicios
│   ├── globals.css           # Estilos globales y tema
│   ├── layout.tsx            # Layout principal con Header/Footer
│   └── page.tsx              # Homepage
├── components/
│   ├── CTAButton.tsx         # Componente de botón CTA reutilizable
│   ├── Footer.tsx            # Footer del sitio
│   └── Header.tsx            # Header con navegación
├── public/
│   └── images/               # Imágenes estáticas
├── package.json              # Dependencias y scripts
├── tailwind.config.ts        # Configuración de Tailwind
└── tsconfig.json             # Configuración de TypeScript
```

## 🎨 Componentes Reutilizables

### CTAButton
Botón de llamado a la acción con variantes:
- `variant`: 'primary' | 'accent' | 'outline'
- `size`: 'sm' | 'md' | 'lg'

### Header
Navegación responsive con:
- Logo de RODIL
- Menú desktop
- Menú móvil (hamburguesa)
- CTA "Pedir Presupuesto"

### Footer
Footer completo con:
- Información de contacto
- Enlaces de navegación
- Enlaces legales
- Diseño responsive

## 🔧 Personalización

### Colores

Los colores se definen en `app/globals.css`:

```css
/* Primary - Verde */
--color-primary-500: #22c55e;

/* Accent - Peach/Naranja */
--color-accent-500: #f97316;
```

### Metadata

SEO metadata en `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "...",
  description: "...",
  keywords: [...],
  // ...
};
```

## 📝 Contenido

### Información de la Empresa

- **Nombre**: Puertas y Armarios RODIL
- **Dirección**: Pso. Val 21, 28804 Alcalá de Henares, Madrid
- **Teléfonos**: 641 609 822 / 918 899 903
- **Horario**: Lun-Vie 10:00-14:00 / 17:00-20:00
- **Zona**: Corredor del Henares

### Servicios

1. **Puertas**
   - Interior (lacadas, barnizadas, natural, rústicas)
   - Exterior (seguridad, decorativas)

2. **Armarios**
   - Frentes abatibles/correderas
   - Vestidores
   - Interiores personalizados
   - Cubreradiadores

3. **Tarimas**
   - Interior (flotante, resistente al agua)
   - Exterior (maderas tropicales)

## 🖼️ Imágenes

Las imágenes actuales son placeholders de Unsplash. Para usar imágenes reales:

1. Coloca las imágenes en `public/images/`
2. Actualiza las rutas en los componentes
3. Optimiza las imágenes para web (JPEG/WebP)

### Recomendaciones de Imágenes

- Formato: WebP o JPEG
- Tamaño máximo: 800KB por imagen
- Dimensiones: 1200-1600px de ancho
- Usar imágenes reales de trabajos realizados

## 📱 Responsive Design

El sitio está optimizado para:

- **Móvil**: 320px+
- **Tablet**: 768px+
- **Desktop**: 1024px+
- **Large Desktop**: 1280px+

## 🔍 SEO

### Características SEO Implementadas

- Meta tags completos
- Open Graph para redes sociales
- Twitter Cards
- Sitemap (generar)
- Robots.txt (crear)
- Etiquetas semánticas HTML5
- URLs limpias y descriptivas

### Próximos Pasos SEO

1. Generar sitemap.xml
2. Crear robots.txt
3. Verificar Google Search Console
4. Implementar structured data (JSON-LD)
5. Optimizar velocidad (Core Web Vitals)

## 🚀 Despliegue

### Opciones de Hosting

1. **Vercel** (Recomendado para Next.js)
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   - Conectar repositorio Git
   - Configurar build command: `npm run build`
   - Publish directory: `.next`

3. **Hosting Propio**
   - Compilar: `npm run build`
   - Subir archivos `.next/` y `public/`
   - Configurar Node.js server

## 📧 Formulario de Contacto

El formulario necesita backend para funcionar. Opciones:

1. **Formspree** (Más sencillo)
2. **SendGrid** (Email)
3. **API propia** (Next.js API Routes)

## 🛠️ Mantenimiento

### Actualizar Contenido

- Textos: Editar archivos `.tsx` en `app/`
- Imágenes: Reemplazar en `public/images/`
- Colores: Modificar `app/globals.css`

### Agregar Nueva Página

```bash
# Crear directorio y archivo
mkdir app/nueva-pagina
touch app/nueva-pagina/page.tsx
```

## 📞 Contacto de Soporte

Para preguntas o soporte técnico:
- Revisar documentación de Next.js: https://nextjs.org/docs
- Revisar documentación de Tailwind: https://tailwindcss.com/docs

## 📄 Licencia

Este proyecto fue desarrollado para Puertas y Armarios RODIL.

---

**Desarrollado con ❤️ usando Next.js y Tailwind CSS**

git add .
git commit -m "Initial commit"
git push -u origin main

https://github.com/zamolxis-es/rodil 