# Link-analyzer

🔗 **Pruébalo aquí:** https://ttvsandro.github.io/Link-analyzer/

Hola, soy Alejandro, un estudiante que intenta abrirse camino en el mundo de la ciberseguridad. Este es uno de mis primeros proyectos: un analizador de enlaces sospechosos.

## ¿Qué hace?

Analiza cualquier URL y le da un veredicto — **Seguro**, **Sospechoso** o **Malicioso** — combinando dos fuentes:

1. **Motor de heurísticas propio** (100% en el navegador): revisa la estructura del enlace en busca de patrones típicos de phishing — direcciones IP en vez de dominio, ausencia de HTTPS, acortadores de enlaces, punycode, TLDs sospechosos, suplantación de marcas conocidas, palabras señuelo, longitud excesiva, puertos no estándar, entre otros.
2. **Google Safe Browsing API**: una consulta en tiempo real a las listas de sitios peligrosos de Google, a través de un pequeño proxy propio (Cloudflare Workers) que mantiene la API key fuera del alcance del navegador.

## Cómo usarlo

1. Copia el enlace que quieras analizar.
2. Pégalo en el campo de texto del escáner.
3. Pulsa **"ANALIZAR ENLACE"**.
4. Lee el veredicto y las razones detrás de él.

## ⚠️ Importante

- Este analizador **solo examina el enlace en sí**. Un sitio no marcado como malicioso puede seguir conteniendo malware descargable — sé precavido con lo que descargas, no solo con dónde haces clic.
- Ningún analizador automático es 100% preciso. Úsalo como una señal más, no como garantía absoluta.
- He usado herramientas de IA para construir este proyecto. Si tienes algún problema relacionado con el uso de IA, te recomiendo dejar de usar la web.

## Stack técnico

- HTML, CSS y JavaScript vanilla (sin frameworks) para el frontend.
- Cloudflare Workers como proxy serverless hacia Google Safe Browsing API (mantiene la key fuera del cliente).
- Desplegado en GitHub Pages.
