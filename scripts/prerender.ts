/**
 * Pre-renderizado del blog a HTML estático.
 *
 * Se ejecuta después de `vite build` y genera, dentro de dist/:
 *   - blog/index.html                  (lista de artículos)
 *   - blog/<slug>/index.html           (cada artículo)
 *
 * Cada archivo lleva su propio <title>, meta description, canonical,
 * Open Graph, JSON-LD y el contenido del artículo como HTML legible
 * dentro de #root — así los rastreadores que no ejecutan JavaScript
 * (la mayoría de los bots de IA) ven el contenido completo. Cuando el
 * navegador carga React, la app reemplaza ese contenido y funciona
 * como SPA normal.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { blogPosts, AUTHOR_PROFILES, type BlogPost } from '../src/data/blogPosts'
import { services } from '../src/data/services'
import { faqs } from '../src/data/faqs'
import { googleReviews, GOOGLE_PROFILE_URL } from '../src/data/googleReviews'

const SITE_URL = 'https://rozagencia.com'
const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Ancho y alto reales de una imagen de public/ (JPG o PNG) para declarar width/height
// en el HTML y evitar saltos de diseño mientras carga (CLS).
function imageSize(publicPath: string): { width: number; height: number } | null {
  try {
    const buf = readFileSync(join(DIST, publicPath.replace(/^\//, '')))
    if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) }
    let i = 2
    while (i < buf.length) {
      if (buf[i] !== 0xff) return null
      const marker = buf[i + 1]
      const len = buf.readUInt16BE(i + 2)
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) }
      i += 2 + len
    }
  } catch {
    // sin dimensiones si la imagen no existe o no se puede leer
  }
  return null
}

const sizeAttrs = (src: string) => {
  const d = imageSize(src)
  return d ? ` width="${d.width}" height="${d.height}"` : ''
}

// Menú del sitio en el HTML que leen los rastreadores: enlaces internos a las páginas principales
const siteNav = () =>
  `<nav><a href="/">Inicio</a> · ${services.map((sv) => `<a href="/servicios/${sv.slug}">${escapeHtml(sv.name)}</a>`).join(' · ')} · <a href="/blog">Blog</a></nav>`

const inline = (s: string) =>
  escapeHtml(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a href="$2">$1</a>')

// Convierte el contenido markdown-simple de los posts a HTML semántico
function contentToHtml(content: string): string {
  return content
    .trim()
    .split('\n\n')
    .map((block) => {
      const b = block.trim()
      // El título ya va como <h1> del artículo; repetirlo daría dos <h1>
      if (b.startsWith('# ')) return ''
      if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`
      if (b.startsWith('---')) return '<hr />'
      if (b.startsWith('- ')) {
        const items = b
          .split('\n')
          .map((l) => `<li>${inline(l.replace(/^- /, ''))}</li>`)
          .join('')
        return `<ul>${items}</ul>`
      }
      if (/^\d+\. /.test(b)) {
        const items = b
          .split('\n')
          .map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`)
          .join('')
        return `<ol>${items}</ol>`
      }
      return `<p>${inline(b)}</p>`
    })
    .join('\n')
}

function applyMeta(
  html: string,
  opts: { title: string; description: string; path: string; image: string }
) {
  const url = `${SITE_URL}${opts.path}`
  const image = `${SITE_URL}${opts.image}`
  const title = escapeHtml(opts.title)
  const description = escapeHtml(opts.description)

  // Reemplazos con función: el texto puede traer "$" (ej. "$17,29 USD") y en un
  // string de reemplazo "$1"/"$2" se interpretarían como grupos de la regex.
  const setAttr = (src: string, re: RegExp, value: string) =>
    src.replace(re, (_m, before: string, after: string) => `${before}${value}${after}`)

  let out = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`)
  out = setAttr(out, /(<meta name="description" content=")[^"]*(")/, description)
  out = setAttr(out, /(<link rel="canonical" href=")[^"]*(")/, url)
  out = setAttr(out, /(<meta property="og:title" content=")[^"]*(")/, title)
  out = setAttr(out, /(<meta property="og:description" content=")[^"]*(")/, description)
  out = setAttr(out, /(<meta property="og:url" content=")[^"]*(")/, url)
  out = setAttr(out, /(<meta property="og:image" content=")[^"]*(")/, image)
  out = setAttr(out, /(<meta name="twitter:title" content=")[^"]*(")/, title)
  out = setAttr(out, /(<meta name="twitter:description" content=")[^"]*(")/, description)
  out = setAttr(out, /(<meta name="twitter:image" content=")[^"]*(")/, image)
  return out
}

function injectJsonLd(html: string, jsonLd: object) {
  return html.replace(
    '</head>',
    () => `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script></head>`
  )
}

function injectRootContent(html: string, body: string) {
  return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

function postJsonLd(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.date,
    ...(post.updated ? { dateModified: post.updated } : {}),
    inLanguage: 'es',
    author: {
      '@type': 'Person',
      name: post.author.split(' - ')[0],
      ...AUTHOR_PROFILES[post.author.split(' - ')[0]],
      worksFor: { '@type': 'Organization', name: 'ROZ Social Media' },
    },
    publisher: {
      '@type': 'Organization',
      name: 'ROZ Social Media',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  }
}

const template = readFileSync(join(DIST, 'index.html'), 'utf8')

// --- Página de inicio ---
// Duplica (no importa) el copy de Hero/Services/Philosophy/Team/Results/Testimonials:
// es el único contenido legible que ven los bots que no ejecutan JavaScript (la mayoría
// de rastreadores de IA), así que debe mantenerse alineado con esos componentes.
const homeServices = [
  ['Redes Sociales', 'Gestión estratégica de presencia en todas las plataformas de Meta.'],
  ['Producción de Contenido', 'Contenido que genera engagement y convierte audiencia.'],
  ['Publicidad en Facebook e Instagram', 'Anuncios pensados para generar mensajes y ventas, con resultados medibles.'],
  ['Branding', 'Identidad visual coherente y memorable para tu marca.'],
  ['Estrategia Creativa', 'Conceptos innovadores que diferencian tu marca del mercado.'],
  ['Posicionamiento', 'Autoridad digital y liderazgo en tu nicho de mercado.'],
]

const homePillars = [
  ['Estrategia', 'Cada decisión está fundamentada en data y análisis profundo del mercado.'],
  ['Posicionamiento', 'Construimos autoridad digital que diferencia tu marca en el mercado.'],
  ['Crecimiento', 'Resultados medibles: más seguidores, más ventas, más impacto.'],
  ['Escalabilidad', 'Sistemas que funcionan hoy y mañana, a cualquier escala.'],
  ['Acompañamiento', 'Somos consejeros constantes de tu marca. Te asesoramos en cada decisión para que inviertas estratégicamente, no solo gastes presupuesto.'],
]

const homeTeam = [
  ['Santiago Rosales C.', 'CEO - Estrategia y Productor'],
  ['Laura Rosales C.', 'Administradora & Directora de Producción Audiovisual'],
  ['Nikolas Garcia', 'Co-Fundador & Estratega Digital de Campañas Publicitarias'],
  ['Kevin Ríos', 'Camarógrafo / Filmmaker'],
  ['Paulina Villegas', 'Especialista en Edición de Video'],
  ['Erika Valencia', 'Diseñadora Gráfica - Especialista en Redes Sociales'],
  ['Juan Herrera', 'Asistente de Producción'],
  ['Camila Echeverri', 'Directora Creativa & Gestora de Negocio'],
  ['Lina Gómez', 'Socia Co-Fundadora - Operaciones USA'],
  ['Valentina Correa', 'Asistente Administrativo'],
]

const homeTestimonials = [
  ['Brian Lopez', '@troncos05', 'Gracias por el acompañamiento y crecimiento que hemos tenido juntos. Cracks'],
  ['Paula Posada', '@odentoco', '¡Ellos son mi agencia favorita! Estuve mucho tiempo buscándolos, pero ahora que los encontré, no los suelto. Los recomiendo al 100%.'],
  ['Camilo Arango', '@dr.camiloarango', 'Excelente equipo, producciones impecables con ellos.'],
  ['Sara Alzate', '@anamorapereira', 'Triplicando en ventas gracias al acompañamiento de todo el equipo.'],
  ['Katherine Muñoz', '@opticalet18perreira', 'Son los mejores, súper recomendados. Muchas gracias.'],
]

const homeBody = `
<main>
  <h1>Agencia de publicidad y marketing digital en Pereira</h1>
  <h2>Construimos marcas que venden</h2>
  <p>Agencia Roz (ROZ Social Media) — agencia de publicidad y marketing digital en Pereira, Colombia.</p>
  <p>Estrategia digital que convierte atención en crecimiento real. Posicionamiento, autoridad y resultados medibles para tu marca. Agencia digital premium con operaciones en Colombia y USA.</p>

  <section id="servicios">
    <h2>Nuestros servicios</h2>
    <ul>
      ${homeServices.map(([title, desc]) => `<li><strong>${escapeHtml(title)}</strong> — ${escapeHtml(desc)}</li>`).join('\n      ')}
    </ul>
    <p>Más detalle: ${services.map((sv) => `<a href="/servicios/${sv.slug}">${escapeHtml(sv.name)}</a>`).join(' · ')}</p>
  </section>

  <section id="filosofia">
    <h2>¿Qué es ROZ?</h2>
    <p>Agencia Roz (también ROZ Social Media) es una agencia de publicidad y marketing digital en Pereira, enfocada en construir marcas que dominan. No hacemos campañas genéricas ni tácticas de corto plazo.</p>
    <p>Trabajamos en estrategia profunda, posicionamiento sostenible y crecimiento escalable. Cada proyecto es una oportunidad para transformar una marca en líder de su industria. +5 años de experiencia, +100 marcas escaladas.</p>
    <ul>
      ${homePillars.map(([title, desc]) => `<li><strong>${escapeHtml(title)}</strong> — ${escapeHtml(desc)}</li>`).join('\n      ')}
    </ul>
  </section>

  <section id="equipo">
    <h2>Equipo</h2>
    <ul>
      ${homeTeam.map(([name, role]) => `<li>${escapeHtml(name)} — ${escapeHtml(role)}</li>`).join('\n      ')}
    </ul>
  </section>

  <section id="resultados">
    <h2>Resultados que hablan por sí solos</h2>
    <p>Números reales de proyectos reales. Cada métrica representa marcas que escalaron con ROZ.</p>
    <ul>
      <li>$100M+ COP invertidos en Meta Ads</li>
      <li>100+ marcas trabajadas</li>
      <li>+8 países de presencia y alcance</li>
      <li>4 meses de life time value promedio</li>
      <li>Resultados desde el primer mes</li>
      <li>Soporte 7/7</li>
    </ul>
  </section>

  <section id="testimonios">
    <h2>Testimonios de clientes</h2>
    <ul>
      ${homeTestimonials.map(([name, handle, content]) => `<li>&ldquo;${escapeHtml(content)}&rdquo; — ${escapeHtml(name)} (${escapeHtml(handle)})</li>`).join('\n      ')}
    </ul>
  </section>

  <section id="resenas-google">
    <h2>Reseñas en Google</h2>
    <ul>
      ${googleReviews.map((r) => `<li>&ldquo;${escapeHtml(r.text)}&rdquo; — ${escapeHtml(r.name)}</li>`).join('')}
    </ul>
    <p><a href="${GOOGLE_PROFILE_URL}">Ver todas las reseñas de Agencia Roz en Google</a></p>
  </section>

  <section id="preguntas-frecuentes">
    <h2>Preguntas frecuentes</h2>
    ${faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
  </section>

  <p>Contacto: <a href="mailto:rozagencia23@gmail.com">rozagencia23@gmail.com</a> · WhatsApp +57 321 851 5587 · Pereira, Risaralda, Colombia. También en <a href="/blog">el blog</a>.</p>
</main>`

const homeHtml = injectRootContent(
  injectJsonLd(template, {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }),
  homeBody
)
writeFileSync(join(DIST, 'index.html'), homeHtml)
console.log('prerender: index.html')

// --- Página /blog (lista de artículos) ---
const listBody = `
${siteNav()}
<main>
  <h1>Blog de publicidad en Facebook e Instagram — Agencia Roz</h1>
  <p>Datos reales de campañas de publicidad en Facebook e Instagram (Meta Ads), estrategias que funcionan y aprendizajes de más de 300 proyectos en Colombia.</p>
  <ul>
    ${blogPosts
      .map(
        (p) => `<li>
      <a href="/blog/${p.slug}"><h2>${escapeHtml(p.title)}</h2></a>
      <p>${escapeHtml(p.excerpt)}</p>
    </li>`
      )
      .join('\n')}
  </ul>
</main>`

let listHtml = applyMeta(template, {
  title: 'Blog de publicidad en Facebook e Instagram | Agencia Roz',
  description:
    'Datos reales de campañas de publicidad en Facebook e Instagram (Meta Ads): costos por seguidor, por conversación y estrategias que funcionan en Colombia.',
  path: '/blog',
  image: '/og-blog.jpg',
})
listHtml = injectJsonLd(listHtml, {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Blog de publicidad en Facebook e Instagram — Agencia Roz',
  url: `${SITE_URL}/blog`,
  inLanguage: 'es',
  publisher: { '@type': 'Organization', name: 'ROZ Social Media' },
  blogPost: blogPosts.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    url: `${SITE_URL}/blog/${p.slug}`,
    datePublished: p.date,
  })),
})
listHtml = injectRootContent(listHtml, listBody)

mkdirSync(join(DIST, 'blog'), { recursive: true })
writeFileSync(join(DIST, 'blog', 'index.html'), listHtml)
console.log('prerender: blog/index.html')

// --- Cada artículo /blog/<slug> ---
for (const post of blogPosts) {
  const galleryImages = post.images && post.images.length > 0 ? [post.image, ...post.images] : [post.image]
  const galleryHtml = galleryImages
    .map(
      (src, i) =>
        `<img src="${src}" alt="${escapeHtml(post.title)} - lámina ${i + 1} de ${galleryImages.length}"${sizeAttrs(src)} />`
    )
    .join('\n    ')

  const morePosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 4)

  const articleBody = `
${siteNav()}
<main>
  <article>
    <p><a href="/blog">Blog</a></p>
    <h1>${escapeHtml(post.title)}</h1>
    <p>Por ${escapeHtml(post.author)} — ${post.date}</p>
    ${galleryHtml}
    ${contentToHtml(post.content)}
    <p><a href="${SITE_URL}">ROZ Social Media — Agencia digital en Pereira, Colombia</a></p>
  </article>
  <section>
    <h2>Sigue leyendo</h2>
    <ul>${morePosts.map((p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a></li>`).join('')}</ul>
    <p>Servicios: ${services.map((sv) => `<a href="/servicios/${sv.slug}">${escapeHtml(sv.name)}</a>`).join(' · ')}</p>
  </section>
</main>`

  let html = applyMeta(template, {
    title: `${post.title} | Agencia Roz`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  })
  html = injectJsonLd(html, postJsonLd(post))
  html = injectRootContent(html, articleBody)

  mkdirSync(join(DIST, 'blog', post.slug), { recursive: true })
  writeFileSync(join(DIST, 'blog', post.slug, 'index.html'), html)
  console.log(`prerender: blog/${post.slug}/index.html`)
}

// --- Páginas de servicio /servicios/<slug> ---
for (const sv of services) {
  const related = sv.relatedPosts
    .map((slug) => blogPosts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p))

  const body = `
<main>
  <nav><a href="/">Inicio</a> / Servicios / ${escapeHtml(sv.name)}</nav>
  <h1>${escapeHtml(sv.heading[0])} ${escapeHtml(sv.heading[1])}</h1>
  <p>${escapeHtml(sv.intro)}</p>
  <h2>Resultados</h2>
  <ul>${sv.proof.map((p) => `<li><strong>${escapeHtml(p.value)}</strong> ${escapeHtml(p.label)}${p.postSlug ? ` (<a href="/blog/${p.postSlug}">ver el caso</a>)` : ''}</li>`).join('')}</ul>
  <h2>Para quién es</h2>
  <ul>${sv.forWhom.map((f) => `<li><strong>${escapeHtml(f.title)}</strong> — ${escapeHtml(f.text)}</li>`).join('')}</ul>
  <h2>Qué incluye</h2>
  <ul>${sv.includes.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
  <h2>Cómo trabajamos</h2>
  <ol>${sv.process.map((p) => `<li><strong>${escapeHtml(p.title)}</strong> — ${escapeHtml(p.text)}</li>`).join('')}</ol>
  <h2>Del blog</h2>
  <ul>${related.map((p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a></li>`).join('')}</ul>
  <p><a href="https://wa.me/573218515587">Cotizar este servicio por WhatsApp</a> · <a href="${SITE_URL}">ROZ Social Media — Agencia digital en Pereira, Colombia</a></p>
</main>`

  let html = applyMeta(template, {
    title: sv.metaTitle,
    description: sv.metaDescription,
    path: `/servicios/${sv.slug}`,
    image: sv.ogImage,
  })
  html = injectJsonLd(html, {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: sv.name,
    serviceType: sv.name,
    description: sv.metaDescription,
    url: `${SITE_URL}/servicios/${sv.slug}`,
    areaServed: [
      { '@type': 'Country', name: 'Colombia' },
      { '@type': 'Country', name: 'United States' },
    ],
    provider: { '@type': 'LocalBusiness', name: 'ROZ Social Media', url: SITE_URL, telephone: '+573218515587' },
  })
  html = injectJsonLd(html, {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: sv.name, item: `${SITE_URL}/servicios/${sv.slug}` },
    ],
  })
  html = injectRootContent(html, body)

  mkdirSync(join(DIST, 'servicios', sv.slug), { recursive: true })
  writeFileSync(join(DIST, 'servicios', sv.slug, 'index.html'), html)
  console.log(`prerender: servicios/${sv.slug}/index.html`)
}

// --- /privacidad ---
// Contenido corto para rastreadores; el navegador carga la versión completa con React.
let privacyHtml = applyMeta(template, {
  title: 'Política de Privacidad | Agencia Roz',
  description:
    'Cómo Agencia Roz (ROZ Social Media) recopila y usa datos a través de Microsoft Clarity, Google Analytics y Meta Pixel.',
  path: '/privacidad',
  image: '/og-image.jpg',
})
privacyHtml = injectRootContent(
  privacyHtml,
  `
${siteNav()}
<main>
  <h1>Política de Privacidad</h1>
  <p>Cómo Agencia Roz (ROZ Social Media) recopila y usa datos a través de Microsoft Clarity, Google Analytics y Meta Pixel.</p>
</main>`
)
mkdirSync(join(DIST, 'privacidad'), { recursive: true })
writeFileSync(join(DIST, 'privacidad', 'index.html'), privacyHtml)
console.log('prerender: privacidad/index.html')

// --- 404.html ---
// Vercel lo sirve con estado 404 para cualquier dirección que no exista (sin el
// reenvío general a index.html, que hacía que toda dirección respondiera 200).
let notFoundHtml = applyMeta(template, {
  title: 'Página no encontrada | Agencia Roz',
  description: 'La página que buscas no existe. Vuelve al inicio de Agencia Roz.',
  path: '/404',
  image: '/og-image.jpg',
})
notFoundHtml = notFoundHtml
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />')
  .replace(/<meta name="googlebot"[^>]*>/, '<meta name="googlebot" content="noindex" />')
notFoundHtml = notFoundHtml.replace(/<link rel="canonical"[^>]*>\s*/, '')
notFoundHtml = injectRootContent(
  notFoundHtml,
  `
${siteNav()}
<main>
  <h1>Página no encontrada</h1>
  <p>La página que buscas no existe o cambió de dirección. <a href="/">Vuelve al inicio</a> o mira <a href="/blog">el blog</a>.</p>
</main>`
)
writeFileSync(join(DIST, '404.html'), notFoundHtml)
console.log('prerender: 404.html')
