# Diseño general de la web BuboLabs

## 1. Objetivo

La web presenta a **BuboLabs** como un estudio de software para pequeños negocios y emprendimientos de Latinoamérica hispanohablante.

Mensaje principal:

> Convierte Excel o papel en un sistema simple de usar.

La experiencia busca ser directa, profesional y clara. El usuario debe entender rápido qué hace BuboLabs, qué servicios ofrece, cuánto puede costar de entrada y cómo solicitar una cotización.

## 2. Identidad visual

### Paleta

| Color | Código | Uso principal |
|---|---|---|
| Petróleo noche | `#0B3B3E` | Fondo principal, bloques de contenido y encabezados |
| Petróleo profundo | `#041A1D` | Barra superior, footer y CTA final |
| Verde azulado | `#0F766E` | Botones, enlaces, acciones y estados activos |
| Ámbar | `#F59E0B` | Acentos, etiquetas, iconos y hover |
| Arena | `#F5F0E6` | Fondos claros principales |
| Arena secundaria | `#EADBC7` | Separadores, bordes y fondos de apoyo |
| Texto oscuro | `#122629` | Texto principal sobre fondos claros |
| Texto secundario | `#526A6D` | Descripciones y texto de apoyo |
| Blanco cálido | `#FFFDF8` | Texto sobre fondos oscuros y tarjetas claras |

La paleta evita grandes superficies verdes claras. Los fondos claros usan arena, mientras que los bloques de contraste usan petróleo y petróleo profundo.

### Tipografías

- **Sora:** títulos, encabezados, nombres de servicios y elementos destacados.
- **Inter:** texto general, párrafos, navegación, botones y contenido funcional.

La carga tipográfica se realiza desde Google Fonts.

### Logo

- Logo principal: búho tipográfico con ojos ámbar.
- Fondo oscuro: usar la variación clara/transparente del logo.
- Fondo claro: usar la variación oscura/transparente.
- No colocar el logo dentro de un bloque rectangular.
- No deformar, recolorear ni alterar las proporciones.

Archivos principales:

- `public/images/logos/bubolabs-logo-dark.webp`
- `public/images/logos/bubolabs-logo-light.webp`
- `public/bubolabs-icon.webp`
- `public/bubolabs-icon-192.png`
- `public/bubolabs-icon-512.png`

## 3. Arquitectura de la página principal

La ruta `/` presenta el siguiente flujo:

1. **Hero**
   - Mensaje central sobre Excel o papel.
   - CTA principal a WhatsApp.
   - Enlace secundario a servicios.
   - Logo BuboLabs y etiquetas Web, Móvil y Escritorio.

2. **Quiénes somos**
   - Cuatro tarjetas:
     - ¿Quiénes somos?
     - Costos accesibles
     - Flexibilidad
     - Orientación al cliente

3. **Servicios**
   - Landing/sitio básico.
   - Sitio web de negocio.
   - Tienda en línea.
   - Sistema web a medida.
   - App móvil MVP.
   - Automatización/escritorio.
   - Mantenimiento mensual.
   - Todos los precios se muestran como rangos de entrada en USD.

4. **Proceso de trabajo**
   - Cuéntanos qué necesita tu negocio.
   - Definimos alcance y cotización.
   - Construimos y revisamos.
   - Entregamos y acompañamos.

5. **Condiciones comerciales**
   - 30% de anticipo y resto a la entrega.
   - PayPal, Binance y transferencia.
   - 30 días de soporte gratis.
   - Sitio estándar 1–2 semanas; avanzado 4–6.
   - Hosting desde $2 USD/mes.
   - Gestión de dominios.

6. **Testimonios**
   - Turísticos Becerros.
   - Arturo Mauricio.
   - Jose Rivas.
   - Enlace a reseñas de Google.

7. **FAQ**
   - Costos.
   - Tiempos.
   - Soporte.
   - Modificaciones.
   - Información para iniciar.
   - Pago.
   - Hosting.
   - Dominios.
   - CTA a WhatsApp para otras dudas.

8. **CTA final**
   - Mensaje para convertir un proceso en sistema.
   - WhatsApp como acción principal.
   - Lista de canales en el orden requerido.

9. **Footer**
   - Logo BuboLabs.
   - Descripción breve.
   - Navegación interna.
   - WhatsApp, TikTok, Facebook, Instagram, YouTube y Google.

## 4. Contacto

El orden de prioridad se conserva en toda la experiencia:

1. WhatsApp: `+52 33 3626 5402`
2. TikTok: `@bubolabs`
3. Facebook: `BuboLabs`
4. Instagram: `@bubolabs.dev`
5. YouTube: `@BuboLabs`

WhatsApp es la acción principal en el hero, navegación móvil, CTA final y footer.

No publicar:

- El correo interno `admin.bubolabs@gmail.com`.
- El número anterior.
- Correo B-Sites como contacto protagonista.

## 5. Componentes principales

### Navbar

- Barra fija sobre fondo `#041A1D`.
- Logo BuboLabs a la izquierda.
- Enlaces a Servicios, Proceso, Testimonios y FAQ.
- Botón WhatsApp a la derecha.
- Se oculta al bajar y reaparece al subir.
- En móvil se ocultan los enlaces; queda el botón de WhatsApp y un botón flotante.

### Hero

- Grid de dos columnas en escritorio.
- Una columna en tablet y móvil.
- Fondo petróleo noche.
- Tipografía de gran impacto.
- Logo en contenedor con borde suave y fondo profundo.

### Tarjetas

- Bordes suaves y radios de 14–16 px.
- Sombras ligeras sobre fondos arena.
- Iconos uniformes y consistentes.
- Acciones con verde azulado.
- Acentos ámbar para clasificación y jerarquía.

### FAQ

- Elementos `<details>` nativos.
- Fondo arena claro.
- Resumen con tipografía Sora.
- Respuesta con texto secundario.

### Footer

- Fondo `#041A1D`.
- Grid de tres columnas en escritorio.
- Una columna en móvil.
- Contactos con iconos uniformes.
- Línea inferior con año dinámico.

## 6. Rutas disponibles

| Ruta | Diseño/propósito |
|---|---|
| `/` | Página principal BuboLabs |
| `/desarrollo-web-guadalajara` | Alias de la página principal |
| `/inicio` | Menú rápido de acceso y redes |
| `/portafolio` | Galería filtrable de proyectos |
| `/clientes` | Acceso al panel de clientes |
| `/HOST01` | Página de pago anual de hosting |
| `/portafolio/ElSabor` | Demo de restaurante |
| `/portafolio/Clinica` | Demo de clínica |
| `*` | Página 404 BuboLabs |

Las rutas secundarias conservan su función original, pero adoptan la identidad BuboLabs:

- Logo y favicon nuevos.
- Paleta petróleo, arena, verde azulado y ámbar.
- Tipografías Sora e Inter.
- Redes y WhatsApp actualizados.
- Créditos de marca BuboLabs.

## 7. Responsive

### Escritorio

- Hero de dos columnas.
- Servicios en tres columnas.
- Sobre nosotros en dos columnas.
- Proceso y condiciones en cuatro columnas.
- Footer en tres columnas.

### Tablet

- Hero de una columna.
- Servicios en dos columnas.
- Proceso y condiciones en dos columnas.
- Footer adapta su distribución.

### Móvil

- Grid de una columna.
- Navegación principal ocultada.
- Botón WhatsApp fijo.
- Tipografía fluida.
- Márgenes laterales reducidos.
- Tarjetas sin altura mínima rígida.
- Footer en una columna.

## 8. Interacciones

- Scroll suave.
- Navbar que se oculta al bajar y reaparece al subir.
- Hover sutil en botones y enlaces.
- FAQ desplegable.
- Filtros y búsqueda en portafolio.
- Botones externos con `target="_blank"` y `rel="noopener noreferrer"`.
- Animaciones de entrada ligeras y sin interferir con la lectura.
- Soporte de `prefers-reduced-motion`.

## 9. Accesibilidad y contenido

- Idioma principal: español.
- Textos alternativos en imágenes.
- Iconos decorativos con `aria-hidden`.
- Botones con etiquetas accesibles.
- Contraste alto entre texto y fondos.
- Navegación por teclado en enlaces y `<details>`.
- Enlaces externos con intención clara.
- Uso de etiquetas semánticas: `header`, `nav`, `main`, `section`, `article`, `footer`.

## 10. SEO y metadatos

- Título: `BuboLabs | Software web, móvil y de escritorio`.
- Descripción enfocada en software para pequeños negocios de Latinoamérica.
- Keywords de software web, móvil, escritorio y automatización.
- Canonical del sitio.
- Favicon BuboLabs.
- Manifest PWA con nombre, iconos y colores BuboLabs.
- Idioma HTML en español.

## 11. Criterios de continuidad

Para futuras modificaciones:

- Usar los códigos de esta paleta, no colores nuevos sin aprobación.
- Mantener Sora para títulos e Inter para texto.
- Conservar el orden de contacto.
- Mostrar precios solo como rangos de entrada en USD.
- Incluir la nota de que el costo final depende del alcance.
- No publicar el correo interno.
- No reintroducir el número anterior.
- No cambiar DNS ni desplegar sin aprobación de Eric.
- Mantener testimonios existentes.
- Conservar las condiciones comerciales originales.

## 12. Estado de migración

Pendientes separados de la renovación visual:

- Registrar `bubolabs.dev`.
- Configurar el correo nuevo.
- Redirigir `bsitescomp.com` al dominio nuevo.
- Actualizar QR y enlaces de redes.
- Publicar únicamente con aprobación de Eric.
