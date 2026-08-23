# Link-analyzer

🔗 **Pruébalo aquí:** https://ttvsandro.github.io/Link-analyzer/

Hola, soy Alejandro, un estudiante que intenta abrirse camino en el mundo de la ciberseguridad. Este es uno de mis primeros proyectos: un escáner de seguridad que analiza tanto enlaces como archivos.

## ¿Qué hace?

### Analizar enlaces

Analiza cualquier URL y le da un veredicto — **Seguro**, **Sospechoso** o **Malicioso** — combinando dos fuentes:

1. **Motor de heurísticas propio** (100% en el navegador): revisa la estructura del enlace en busca de patrones típicos de phishing — direcciones IP en vez de dominio, ausencia de HTTPS, acortadores de enlaces, punycode, TLDs sospechosos, suplantación de marcas conocidas (reconociendo también los dominios oficiales reales de esas marcas, para no marcar como sospechoso lo que en realidad es legítimo), palabras señuelo, longitud excesiva, puertos no estándar, entre otros.
2. **Google Safe Browsing API**: una consulta en tiempo real a las listas de sitios peligrosos de Google, a través de un pequeño proxy propio (Cloudflare Workers) que mantiene la API key fuera del alcance del navegador.

### Analizar archivos

Sube un archivo (o arrástralo) y el sistema le da un veredicto — **Seguro**, **Potencialmente peligroso** (con un porcentaje de 40-75% según la gravedad) o **Peligroso** — combinando también dos fuentes:

1. **Motor heurístico propio** (100% en el navegador, el contenido no sale de tu equipo en esta parte): comprueba si la firma binaria real del archivo coincide con su extensión (para detectar ejecutables disfrazados de documentos o imágenes), dobles extensiones, el truco Unicode RTLO que invierte visualmente el nombre del archivo, macros en documentos de Office, entropía anómala (típica de malware empaquetado o cifrado), y cadenas de código asociadas a distintas familias de malware: troyanos de acceso remoto (RAT), ransomware, robo de credenciales/keyloggers, downloaders, malware con persistencia, técnicas anti-análisis, gusanos, rootkits, cryptominers, botnets y exploits.
2. **VirusTotal**: se calcula la huella digital (SHA-256) del archivo y se consulta contra la base de datos de VirusTotal, que agrega los resultados de más de 70 motores antivirus reales. Si el archivo es completamente desconocido para VirusTotal, la web pide tu consentimiento (por defecto activado, pero lo puedes desmarcar) para subirlo entero y que VirusTotal lo analice a fondo — puedes optar por no hacerlo y quedarte solo con la comprobación por hash, que nunca envía el contenido del archivo a ningún sitio.

En ambos casos, cuando el veredicto no es "Seguro", la web muestra además las posibles categorías de malware detectadas (por ejemplo "Ransomware", "Troyano de acceso remoto", "Macro maliciosa"...), no solo un "sí/no".

## Cómo usarlo

1. Entra en la web y elige la pestaña **"ANALIZAR ENLACE"** o **"ANALIZAR ARCHIVO"**.
2. Pega la URL, o sube/arrastra el archivo.
3. Pulsa el botón de analizar.
4. Lee el veredicto y las razones detrás de él.

## ⚠️ Importante

- El analizador de enlaces **solo examina el enlace en sí**. Un sitio no marcado como malicioso puede seguir conteniendo malware descargable — sé precavido con lo que descargas, no solo con dónde haces clic.
- El análisis de archivos por hash solo detecta malware que VirusTotal ya conoce; un archivo completamente nuevo puede no detectarse hasta que subas el archivo completo (con tu consentimiento) para el análisis en profundidad.
- Ningún analizador automático es 100% preciso, ni siquiera combinando 70+ antivirus. Úsalo como una señal más, no como garantía absoluta.
- No subas archivos con información sensible o confidencial si eliges la opción de "subir el archivo completo" — ese contenido se envía a VirusTotal, un servicio de terceros, y pasa a formar parte de su base de datos compartida con la comunidad de seguridad.
- He usado herramientas de IA para construir este proyecto. Si tienes algún problema relacionado con el uso de IA, te recomiendo dejar de usar la web.

## Stack técnico

- HTML, CSS y JavaScript vanilla (sin frameworks) para el frontend.
- Cloudflare Workers como proxy serverless hacia Google Safe Browsing API y VirusTotal (mantiene las API keys fuera del cliente).
- Desplegado en GitHub Pages.
