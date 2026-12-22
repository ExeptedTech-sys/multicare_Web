# MultiCare Medical Assistance — sitio web estático

Rediseño de Dev. ExeptedTech · https://exeptedtech.xyz/

## Publicación en GitHub Pages
1. Conserva una copia del repositorio actual antes de modificarlo.
2. Extrae el ZIP y sube su contenido directamente a la raíz de la rama que publica GitHub Pages. Reemplaza los archivos de igual nombre, incluyendo `index.html`, `multicare.css` y `multicare.js`. No subas el ZIP sin extraerlo ni una carpeta contenedora.
3. En Settings → Pages, verifica que el origen sea la rama y carpeta raíz que usas actualmente. Conserva el archivo `CNAME` (`multicare.lat`) y comprueba que el dominio personalizado y HTTPS estén activos.
4. Revisa las nueve páginas en el sitio publicado, el menú, las anclas, las fotos y los contactos. No es necesario instalar dependencias ni realizar compilación.

## Mantenimiento
- `multicare.css`: diseño compartido y adaptable a distintos tamaños de pantalla.
- `multicare.js`: menú, galería, filtros, vista previa de WhatsApp y copia de teléfono.
- Las imágenes originales WebP se conservan sin cambios; los enlaces son relativos y las URL canónicas corresponden al dominio oficial.
- Se conserva la estructura SEO, el sitemap y robots.txt. No se garantiza posicionamiento.
- El sitio no contiene etiquetas de Ads, GTM o Analytics, ni envía datos del formulario a un servidor propio. El contacto se realiza mediante llamadas o WhatsApp. El aviso de privacidad refleja esta configuración; el responsable del sitio debe comprobar su exactitud y el cumplimiento legal aplicable.
- Antes de cualquier publicidad, revisa la causa de la restricción y usa los procedimientos oficiales de corrección y revisión de la plataforma. El rediseño no implica aprobación publicitaria.

## Versión 3 — mejoras incrementales
- Conserva las nueve páginas originales, sus rutas, enlaces, datos de contacto y las 16 imágenes originales. Incluye una página 404 adicional.
- Menú móvil por categorías, barra de contacto táctil, accesos rápidos, indicador de lectura y retorno al inicio.
- Buscadores locales de servicios y preguntas, contador de galería y navegación por gestos, cotización con plazo opcional y copia de mensaje.
- Imágenes adaptativas WebP de 360/640 px más originales, carga diferida, CSS/JS locales y control de movimiento reducido. No se introducen rastreadores, almacenamiento de datos del paciente ni formularios de servidor.
- El peso total del repositorio aumenta por las variantes de imagen; el navegador selecciona la resolución adecuada. Las imágenes originales se conservan íntegramente.

## Validaciones locales
- Validación estática de las rutas, enlaces originales, anclas, IDs únicos, variantes de imagen y hashes de las imágenes originales.
- Pruebas de interacción y desbordamiento horizontal para las diez páginas a 320, 390, 430, 768, 900, 1024 y 1440 px, en Chromium. Menú, búsqueda, galería, cotizador y alerta de urgencia comprobados. La ejecución conjunta agotó el tiempo del entorno después de 1024 px; 1440 px se verificó en ejecución independiente sin errores JavaScript registrados.
- La navegación URL real quedó bloqueada por la configuración del navegador del entorno de pruebas; se incorporaron CSS, JS e imágenes en memoria para renderizar. Pendiente: publicación, DNS/HTTPS, verificación en dispositivos físicos y envío real de WhatsApp/llamadas. No se hicieron contactos reales.
- Antes de publicar campañas, soluciona las causas de la restricción mediante los procedimientos de revisión oficiales. No hay garantía de aprobación de Ads.

## Versión 4 — SEO local y captación orgánica (Puebla y Tlaxcala)
- 12 páginas totales (11 indexables y 404). Nuevas páginas `ambulancias-tlaxcala.html` y `precio-ambulancia-puebla-tlaxcala.html`, con contenido útil, enlaces desde menú móvil, inicio y pie de página.
- Títulos y descripciones específicos por servicio; encabezados, enlaces internos, contenido local, canónicas absolutas, metadatos sociales y sitemap actualizado. Datos JSON-LD de negocio, sitio, páginas, servicios, contacto y migas de pan. No se inventan reseñas, precios, tiempos de llegada ni sucursales.
- No hay etiquetas activas de Google Ads, GTM ni Analytics. El ZIP V3 ya carecía de ellas; el ZIP original sí las contenía. Reemplazar archivos en GitHub no modifica la configuración de Ads ni elimina etiquetas instaladas por otros sistemas externos.
- Se mantienen imágenes originales, enlaces, navegación, galería, filtros, cotizador y contactos. El formulario de Tlaxcala preselecciona esa región. Se conserva la firma Dev. ExeptedTech.
- Verificaciones: 12 páginas con enlaces y recursos locales válidos, un H1 por página, IDs únicos, canónicas y JSON válidos, sitemap con 11 entradas; imágenes y enlaces anteriores íntegros. Pruebas locales Chromium completadas a 320, 390 y 768 px; la prueba de escritorio conjunta no terminó dentro del límite del entorno. Navegación real al dominio bloqueada; se renderizaron recursos en memoria. No se confirma indexación, rendimiento en red real ni envío de llamadas/WhatsApp.

### Publicación y SEO orgánico
1. Reemplaza todos los archivos de la versión anterior con el contenido de este ZIP. No borres archivos de verificación de Search Console que hayas instalado por separado. Verifica que GitHub Pages publique la rama correcta y que HTTPS funcione.
2. Abre https://search.google.com/search-console/ y selecciona la propiedad multicare.lat. Envía https://multicare.lat/sitemap.xml en Sitemaps. Usa Inspección de URL y solicita indexación del inicio y las dos nuevas páginas. No existe garantía de indexación o ranking el mismo día.
3. En https://business.google.com/ comprueba el Perfil de Empresa: nombre real, teléfonos, horario efectivo, categoría adecuada y áreas realmente atendidas. No declares una sede en Tlaxcala si no existe. Solicita reseñas auténticas sin incentivos, publica fotos reales y mantén coherencia de datos.
4. Verifica la dirección, horarios, servicios, recursos médicos y municipios efectivamente cubiertos antes de publicar. Las nuevas localidades se presentan como consultas sujetas a disponibilidad, no como sucursales. Comprueba que los datos legales y sanitarios sean correctos.
5. Revisa en Search Console las impresiones, clics y consultas locales cada semana. Evalúa las llamadas efectivamente recibidas con registros operativos sin datos clínicos. Google no utiliza meta keywords y el relleno de palabras clave puede perjudicar el SEO.
6. Si hubo suspensión publicitaria, resuelve la causa y solicita revisión oficial: https://support.google.com/adspolicy/answer/9841640. No uses otras cuentas para eludir restricciones. La web puede publicarse para uso orgánico; no se certifica cumplimiento ni aprobación publicitaria. No se reinstala seguimiento publicitario.
