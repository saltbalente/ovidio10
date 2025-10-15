# Curandero Ovidio - Sitio Web Next.js

Este es un sitio web moderno desarrollado con Next.js 15, TypeScript y Tailwind CSS que replica el sitio original de WordPress.

## 🚀 Características

- **Next.js 15**: Framework React moderno con renderizado del lado del servidor
- **TypeScript**: Tipado estático para mayor seguridad y mantenibilidad
- **Tailwind CSS**: Estilos utility-first para un diseño rápido y responsive
- **Optimización de imágenes**: Uso de Next.js Image para carga optimizada de imágenes
- **SEO optimizado**: Metadatos completos para mejor posicionamiento en buscadores
- **Google Tag Manager**: Integración de analytics
- **Diseño responsive**: Se adapta perfectamente a todos los dispositivos
- **Animaciones**: Efectos visuales suaves y profesionales
- **Tags dinámicos**: Rotación automática de etiquetas cada 10 segundos

## 📋 Requisitos

- Node.js 18 o superior
- npm, yarn, pnpm o bun

## 🔧 Instalación

```bash
# Instalar dependencias
npm install

# o con yarn
yarn install

# o con pnpm
pnpm install
```

## 💻 Comandos

### Desarrollo

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

El sitio estará disponible en [http://localhost:3000](http://localhost:3000)

### Producción

Compilar para producción:

```bash
npm run build
```

Iniciar el servidor de producción:

```bash
npm start
```

### Linting

Verificar el código:

```bash
npm run lint
```

## 📁 Estructura del Proyecto

```
curanderos-nextjs/
├── app/
│   ├── components/
│   │   └── DynamicTags.tsx    # Componente de tags dinámicos
│   ├── globals.css            # Estilos globales
│   ├── layout.tsx             # Layout principal
│   └── page.tsx               # Página principal
├── public/
│   └── wp-content/            # Assets estáticos del sitio original
├── next.config.ts             # Configuración de Next.js
├── tailwind.config.ts         # Configuración de Tailwind
└── tsconfig.json              # Configuración de TypeScript
```

## 🎨 Estilos y Diseño

El sitio mantiene el diseño visual idéntico al original con:

- Fondo degradado púrpura/negro
- Animaciones suaves (fadeIn, slideIn, etc.)
- Botones de WhatsApp destacados con efecto hover
- Secciones con fondos semitransparentes
- Imágenes con efecto hover y descripciones
- Tags de servicios con rotación automática
- Diseño responsive para móviles y tablets

## 📱 Funcionalidades

### WhatsApp Integration
Todos los botones de contacto están conectados a WhatsApp con mensaje predefinido:
`https://wa.me/+14784424393?text=ayuda%20con%20el%20maestro%20en%20consulta%20gratis`

### SEO
- Metadatos completos configurados
- Open Graph para redes sociales
- Structured Data (JSON-LD) - listo para agregar
- Sitemap.xml - puede generarse automáticamente

### Google Analytics
- Google Tag Manager integrado
- ID: GTM-P5549GGG

## 🌐 Secciones del Sitio

1. **Header**: Logo y navegación
2. **Hero**: Imagen principal con CTA
3. **Introducción**: Presentación del curandero
4. **Servicios**: 
   - Amarres de Pareja
   - Magia Negra
   - Magia Blanca
   - Magia Roja
   - Endulzamientos
   - Limpias Espirituales
   - Alejamientos
5. **Garantías**:
   - Pago al ver resultados
   - Consultas gratis
   - Seguimiento del caso
6. **Ofertas**: Descuentos especiales
7. **Testimonios**: Casos de éxito
8. **Footer**: Información de contacto

## 🚀 Despliegue

### Vercel (Recomendado)

El proyecto está optimizado para Vercel:

```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Otras plataformas

También compatible con:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Railway
- Render

## 📝 Notas Importantes

- Las imágenes se cargan desde el dominio original `brujo.net`
- Para producción, se recomienda migrar las imágenes a un CDN propio
- El sitio es estático y se genera en tiempo de compilación para máxima velocidad
- Todos los estilos CSS originales han sido preservados

## 🔄 Diferencias con el sitio original

- **Tecnología moderna**: Next.js en lugar de WordPress
- **Mejor rendimiento**: Carga más rápida y optimizada
- **SEO mejorado**: Mejor estructura para buscadores
- **Mantenimiento más fácil**: Código limpio y modular
- **Sin plugins**: Todo integrado nativamente
- **Hosting más económico**: No requiere servidor PHP ni MySQL

## 📄 Licencia

Este proyecto es una recreación del sitio original de Curandero Ovidio.

## 👤 Contacto

WhatsApp: +14784424393

---

Desarrollado con ❤️ usando Next.js
