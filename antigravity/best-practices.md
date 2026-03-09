# Buenas Prácticas para Apps de Bienes Raíces (Next.js)

## ⚡ Rendimiento y Multimedia
* **Imágenes Optimizadas**: Uso estricto del componente `<Image>` de Next.js (`next/image`) para asegurar formatos ligeros (WebP/AVIF).
* **Carga Fluida (Placeholders)**: Utilizar `placeholder="blur"` en imágenes para evitar el salto físico en el diseño durante la carga.
* **Almacenamiento CDN**: Utilizar plataformas como Supabase Storage, AWS S3 o Cloudinary para procesar y servir imágenes de alta calidad.
* **Lazy Loading en Mapas**: Cargar mapas dinámicamente (`next/dynamic`) solo cuando el usuario haga scroll hacia ellos.

## 🏗️ Arquitectura y Renderizado (App Router)
* **Páginas de Propiedades (ISR)**: Usar Incremental Static Regeneration para Detalles de Propiedada, logrando carga instantánea pero actualizable en segundo plano.
* **Buscador y Filtros (SSR)**: Usar Server-Side Rendering para el catálogo y resultados de búsqueda, asegurando datos actualizados y exactos.
* **Limitar "Client Components"**: Utilizar `"use client"` solo donde exista interactividad (ej., Modales, Carruseles de fotos, Mapas).
* **Paginación Server-Side**: Renderizar los listados paginados de la DB en el servidor, no enviar miles de propiedades al cliente de golpe.

## 🔍 SEO y Captación (Leads)
* **URLs Amigables (Slugs)**: En lugar de usar IDs numéricos (`/propiedad/1234`), generar URLs descriptivas y legibles como `/propiedad/casa-con-piscina-en-madrid`. Esto mejora sustancialmente el SEO (keywords en la URL) y la confianza del usuario al compartir el enlace.
* **Metadatos Dinámicos (`generateMetadata`)**: Crear descripciones únicas por propiedad en tiempo de construcción (ej., "Casa 4 hab. en Madrid - €500k").
* **Schema Markup (JSON-LD)**: Agregar `Product` o `RealEstateListing` data estructurada para aparecer con precios en los resultados de Google.
* **Sitemaps Automáticos**: Generar `sitemap.ts` leyendo propiedades activas para rápida indexación de nuevos listados.
* **Filtros Copiables (URLs URLSearchParams)**: Reflejar estados de búsqueda en la URL ("/?city=Miami&beds=3") para que los usuarios las puedan compartir.

## 💎 UI/UX y Diseño "Premium"
* **Skeleton Loaders**: Mostrar "siluetas" o "esqueletos" de propiedades cargando, evitando *spinners* o ruedas blancas aburridas.
* **Aesthetics Elegantes**: Aplicar "Glassmorphism" (efecto cristal), sombras sutiles, microanimaciones y paletas refinadas acordes al lujo.
* **Favoritos "Temporales"**: Permitir marcar propiedades con "Corazón" usando *localStorage* como gancho antes de que el usuario haga login.

## 🗄️ Backend y Seguridad de Datos (Supabase)
* **Cacheo Agresivo**: Cachear los bloques de "Destacados" o "Recientes" en el home con `unstable_cache` para no sobrecargar la base de datos.
* **Protección Anti-Scraping**: Manejar los contactos e intentos de separar cita con funciones *Server Actions*, blindando los queries de DB al cliente.
* **Estados en Tiempo Real**: Reflejar en la UI si alguien más reserva una propiedad ("Reservado", "En Discusión") usando *Supabase Realtime* de forma remota.
