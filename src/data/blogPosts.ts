export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  /** Láminas adicionales del carrusel (además de `image`, que sigue siendo la portada) */
  images?: string[]
  date: string
  /** Fecha de la última actualización del contenido, si se revisó después de publicarse */
  updated?: string
  category: 'educativo' | 'casos' | 'estrategia' | 'tendencia'
  readTime: number
  author: string
}

// Perfil del autor de los artículos; va en el JSON-LD para que Google lo asocie con su LinkedIn
export const AUTHOR_PROFILES: Record<string, { jobTitle: string; sameAs: string[] }> = {
  'Nikolas Garcia': {
    jobTitle: 'Co-Fundador y Estratega de Meta Ads',
    sameAs: ['https://www.linkedin.com/in/nikolasgarciaroz/'],
  },
}

export const CATEGORY_LABELS: Record<BlogPost['category'], string> = {
  educativo: 'Educativo',
  casos: 'Casos',
  estrategia: 'Estrategia',
  tendencia: 'Tendencia',
}

const posts: BlogPost[] = [
  {
    id: 'costo-por-seguidor',
    slug: 'costo-por-seguidor-real',
    title: 'Cuánto cuesta un seguidor en Instagram: de $264 a $3.552 COP',
    excerpt: 'Datos reales de 7 negocios en Colombia con publicidad en Instagram: un seguidor costó entre $264 y $3.552 COP. Por qué varía 13 veces y qué pedirle a tu agencia.',
    content: `
# Cuánto cuesta un seguidor en Instagram: de $264 a $3.552 COP

Cuando revisamos el costo por seguidor real (no solo visitas a perfil) en 7 cuentas de clientes, la diferencia fue de más de 13 veces entre la mejor y la peor cuenta.

En Meta Ads casi todas las agencias reportan "costo por visita a perfil" en sus campañas de tráfico a Instagram. Nosotros también lo hacíamos así.

Pero una visita a perfil no es lo mismo que un seguidor ganado. Por eso empezamos a cruzar el gasto real de campaña contra los seguidores que cada cuenta ganó de verdad, no solo las visitas.

## Estos son los resultados reales

De 7 cuentas distintas, en los últimos meses:

- **Negocio digital:** $264 COP por seguidor (794 seguidores nuevos en 20 días)
- **Carnicería/restaurante:** $457 COP por seguidor (964 seguidores nuevos en 30 días)
- **Clínica de estética:** $742 COP por seguidor
- **Clínica odontológica:** $934 COP por seguidor
- **Clínica de estética (otra):** $938 COP por seguidor
- **Perfumería:** $2.488 COP por seguidor
- **Renting de vehículos:** $3.552 COP por seguidor

## La clave está en dónde no ves

Lo curioso: el costo por visita a perfil en las 7 cuentas era parecido, entre $70 y $130 COP. La diferencia real está en cuántas de esas visitas se quedan siguiendo la cuenta.

Eso depende de:
- **El nicho** - algunas industrias tienen conversión más alta que otras
- **Qué tan bueno es el perfil** - contenido, fotos de producto, diseño
- **Si la gente ya conocía la marca** - alguien que ya te sigue cuesta menos convertir

## Si a tu negocio solo le reportan "costo por visita a perfil"...

Pide también el costo por seguidor real. Son números distintos, y la diferencia te dice mucho más sobre si la campaña realmente está funcionando.

---

*Datos anonimizados por sector, sin nombres de clientes reales. Fuente: banco de datos histórico de campañas (2023-2026).*
    `,
    image: '/blog/post_costo_por_seguidor.png',
    date: '2026-07-06',
    category: 'educativo',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'costo-por-conversacion',
    slug: 'costo-por-conversacion-whatsapp',
    title: 'Costo por conversación de WhatsApp en Meta Ads: ¿cuál es bueno?',
    excerpt: '¿Qué es un buen costo por conversación? Una nos costó $375 COP y otra casi $20.000 COP, y las dos campañas funcionaron. Esto explica la diferencia.',
    content: `
# Costo por conversación de WhatsApp en Meta Ads: ¿cuál es bueno?

Una conversación de WhatsApp nos costó $375 COP. Otra, en un nicho distinto, casi $20.000 COP. Las dos campañas funcionaron bien. Esto es lo que las diferencia.

En Meta Ads todo el mundo se obsesiona con bajar el costo por conversación. Pero comparar ese número entre negocios distintos, sin contexto, es un error.

## Datos reales de campañas de interacción a WhatsApp

Estos son datos de campañas que hemos manejado:

- **Odontología (promoción de fin de año):** $375 COP por conversación
- **Repostería (fecha comercial puntual):** $903 COP por conversación
- **Restaurante (domicilios):** $1.269 COP por conversación
- **Clínica de estética (promoción):** $1.800 COP por conversación
- **Cuidado de mascotas:** $2.495 COP por conversación
- **Renting de vehículos:** $3.124 COP por conversación
- **Odontología (procedimiento de alto ticket):** $19.368 COP por conversación

La diferencia entre el primero y el último es **más de 50 veces**.

## ¿Por qué? Porque no todas las conversaciones valen lo mismo

Una promoción de fin de año, con precio bajo y decisión rápida, genera conversaciones baratas.

Un procedimiento de varios millones de pesos, que la persona piensa durante semanas antes de decidir, genera conversaciones caras — pero cada una vale muchísimo más si se convierte en venta.

## El error más común

Si comparas el costo por conversación de tu negocio contra el de otro sin tener en cuenta:
- El ticket promedio
- Qué tan rápido decide comprar tu cliente
- La complejidad de la venta

...estás comparando cosas que no se pueden comparar.

---

*Datos anonimizados por sector, sin nombres de clientes reales. Fuente: banco de datos histórico de campañas (2023-2026).*
    `,
    image: '/blog/post_costo_por_conversacion.png',
    date: '2026-07-08',
    category: 'educativo',
    readTime: 5,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'investigacion-de-mercado',
    slug: 'investigacion-de-mercado-antes-de-pautar',
    title: 'Investigación de mercado antes de pautar en Facebook e Instagram',
    excerpt: 'Antes del primer anuncio hablamos de quién es el cliente, qué le duele y qué objeciones tiene. Por qué ese paso define el resultado de la campaña.',
    content: `
# Investigación de mercado antes de pautar en Facebook e Instagram

Antes de crear el primer anuncio, casi nunca hablamos de Meta Ads.

Hablamos de quién es el cliente. Qué le duele. Qué objeciones tiene antes de comprar. Qué dice de la marca en internet, sin que nadie le esté vendiendo nada.

Eso es investigación de mercado, y es el paso que la mayoría de campañas se saltan.

## Por qué no armamos una campaña sin esa base

En ROZ Social Media no armamos una campaña sin investigación previa. No porque sea un requisito bonito, sino porque cambia todo lo que viene después:

- **El ángulo del anuncio** — a quién le hablas y con qué tono
- **El nivel de consciencia del público** — si ya conoce el problema, la solución, o ni siquiera sabe que tiene un problema
- **La oferta** — qué gancho realmente mueve a esa audiencia a actuar
- **El destino** — si la conversación cierra mejor por WhatsApp, formulario o en la tienda

## Lo que pasa cuando te saltas este paso

Sin ese trabajo previo, terminas pautando con buen presupuesto pero hablándole a la persona equivocada, del modo equivocado.

El anuncio es solo la punta del iceberg: es lo único que ve el cliente, pero debajo de la superficie está todo el trabajo que decide si esa campaña funciona o no.

La pauta no arregla una estrategia mal pensada. **Solo la hace más cara.**

---

*Así trabajamos las campañas de nuestros clientes en ROZ Social Media: investigación primero, anuncios después.*
    `,
    image: '/blog/post_investigacion_mercado.png',
    date: '2026-07-14',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'trafico-vs-interaccion',
    slug: 'trafico-vs-interaccion-costos-distintos',
    title: 'Tráfico o interacción en Meta Ads: ¿qué es mejor y cuánto cuesta?',
    excerpt: 'Una visita a Instagram cuesta en promedio $143 COP y una conversación de WhatsApp $1.736 COP: doce veces más. Por qué está bien que así sea.',
    content: `
# Tráfico o interacción en Meta Ads: ¿qué es mejor y cuánto cuesta?

Una visita a Instagram me cuesta en promedio $143 COP. Una conversación de WhatsApp, $1.736 COP. Doce veces más cara. Y está bien que así sea.

Cruzando el histórico completo de las cuentas que manejo, esto es lo que veo:

- **Tráfico a Instagram** (seguidores / awareness): ~$143 COP por visita a perfil
- **Interacción a WhatsApp** (venta): ~$1.736 COP por conversación iniciada

La diferencia es de más de 12 veces. No es un problema. Es exactamente lo que se debería esperar.

## Por qué no significan lo mismo

Una visita a perfil es curiosidad. Alguien vio un anuncio, sintió interés, hizo clic. No cuesta casi nada porque no le pide casi nada a cambio.

Una conversación de WhatsApp es intención de compra. La persona ya decidió dar el siguiente paso: escribir, preguntar, avanzar hacia una compra real. Eso vale más, y por eso cuesta más generarlo.

## El error que veo seguido

Comparar estos dos números como si fueran el mismo tipo de resultado. No lo son.

Si el objetivo es awareness, el número que importa es el costo por visita. Si el objetivo es vender, el número que importa es el costo por conversación — y hay que aceptar que ese va a ser más alto.

---

*Cifras del banco de datos histórico: tráfico = 34.549 visitas / $4.955.204 COP invertidos en 13 cuentas. Interacción = 4.031 conversaciones / $6.997.702 COP invertidos en 19 cuentas.*
    `,
    image: '/blog/post_trafico_vs_interaccion.png',
    date: '2026-07-16',
    category: 'educativo',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'tendencia-ia-meta',
    slug: 'ia-de-meta-y-el-rol-del-operador',
    title: 'IA en Meta Ads: qué hace sola y qué sigue siendo humano',
    excerpt: 'En 2026 Meta Ads corre casi solo. Entonces, ¿para qué alguien que gestione las campañas? Lo que ha cambiado y lo que no en más de 5 años manejando cuentas.',
    content: `
# IA en Meta Ads: qué hace sola y qué sigue siendo humano

Meta Ads en 2026 corre prácticamente solo.

La IA de Meta decide en tiempo real a quién mostrarle cada anuncio, cuánto pujar por esa persona, y qué versión de un mismo anuncio probar primero. Todo eso, antes, era trabajo manual de quien manejaba la cuenta.

Por eso me preguntan seguido: ¿para qué sirve alguien que gestione campañas de Meta Ads si la plataforma ya hace casi todo sola?

Llevo más de 5 años en esto, y esto es lo que he visto cambiar:

## Lo que la IA sí decide

La IA de Meta optimiza muy bien la distribución — a quién mostrarle el anuncio, cuándo, y con qué frecuencia, dentro de la información que le des.

## Lo que la IA no decide por ti

Esa información: qué oferta estás promocionando, con qué ángulo le hablas al cliente, en qué momento de decisión de compra está esa persona, y a dónde la mandas después del clic.

Si esa parte está mal — la oferta, el mensaje, el destino — no importa qué tan buena sea la IA optimizando: va a optimizar algo que no funciona, cada vez más rápido.

## Mi trabajo no desapareció. Cambió

Antes ajustaba pujas y públicos a mano. Ahora paso más tiempo pensando en la estrategia que le doy a la máquina para que la ejecute bien.

La IA ejecuta. La estrategia sigue siendo humana.
    `,
    image: '/blog/post_tendencia_ia_meta.png',
    date: '2026-07-16',
    category: 'tendencia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'evolucion-cuenta',
    slug: 'evolucion-mensual-dos-campanas-mismo-costo',
    title: 'Por qué sube el costo por conversación de WhatsApp en Meta Ads',
    excerpt: 'Dos campañas de una clínica de estética subieron de costo el mismo mes sin compartir presupuesto. La causa: concentrar todo en una sola oferta.',
    content: `
# Por qué sube el costo por conversación de WhatsApp en Meta Ads

En esta cuenta de estética manejamos dos campañas de interacción a WhatsApp, una para cada servicio, sin presupuesto compartido entre sí. Esto es lo que vimos mes a mes en cada una:

**Servicio 1:**
- Enero: $3.759 COP por conversación
- Febrero: $1.287 COP
- Marzo: $1.523 COP
- Abril: $2.174 COP
- Mayo: $4.349 COP
- Junio: $3.205 COP

**Servicio 2:**
- Enero: $2.573 COP por conversación
- Febrero: $1.952 COP
- Marzo: $1.800 COP
- Abril: $2.535 COP
- Mayo: $2.642 COP
- Junio: $2.455 COP

## El mes atípico

En mayo, en las dos campañas pausamos los creativos normales y dejamos corriendo solo los de una promoción puntual de día de la madre. El resultado: las dos subieron de costo al mismo tiempo, aunque son servicios distintos y no comparten presupuesto.

Eso no es coincidencia. Cuando una campaña se reduce a una sola oferta, aunque tenga varios creativos, pasan dos cosas a la vez: compites por la misma fecha comercial que el resto del mercado, y el sistema pierde la variedad de ofertas que normalmente usa para encontrar a la audiencia más barata.

## La recuperación

En junio volvimos a correr los creativos normales en ambas — más una campaña nueva de tráfico a Instagram, en reemplazo de una anterior que pausamos — y las dos bajaron otra vez.

Y esto con el presupuesto mensual de la cuenta ya subido cerca de un 31% desde mediados de marzo. No es un tema de menos inversión, sino de qué tan concentrada corre esa inversión.

El costo por resultado no depende solo de cuánta plata metes. Depende de cuántos creativos y ofertas distintas tiene esa campaña corriendo al mismo tiempo.
    `,
    image: '/blog/post_evolucion_cuenta.png',
    date: '2026-07-21',
    category: 'casos',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'cliente-potencial-seguimiento',
    slug: 'el-cliente-potencial-se-ve-lo-que-pasa-despues-no',
    title: 'El cliente potencial no es la venta: qué medir después',
    excerpt: 'El costo por resultado muestra cuánto cuesta el cliente potencial, no si terminó comprando. Por qué medir solo eso deja por fuera la mitad de la historia.',
    content: `
# El cliente potencial no es la venta: qué medir después

Genero el cliente potencial. Ahí es donde casi todos mis clientes dejan de medir.

Llevo años armando campañas de interacción a WhatsApp para negocios locales, y hay una pregunta que casi nadie me puede responder cuando la hago: ¿cuántos de esos clientes potenciales terminaron comprando?

Cuando la campaña, la segmentación y el creativo funcionan, la persona escribe — ya no es un desconocido, es alguien que se interesó porque ese anuncio le habló directamente a él. Les pregunto cosas simples: ¿qué cliente cerraste esta semana? ¿En qué momento dejó de responder? ¿Por qué se enfrió? La respuesta más común es "no sé" — no porque no les importe, sino porque nadie está llevando ese registro.

## El costo por resultado solo cuenta la mitad

Si genero 100 clientes potenciales baratos y ninguno cierra, esa campaña no es barata — es una campaña ciega.

Por eso, además de la campaña, a los negocios con los que trabajo también les compartimos un manual de atención por WhatsApp: tiempos de respuesta esperados, qué responder ante las preguntas más comunes, casos prácticos de cómo llevar la conversación hasta el cierre. La campaña entrega el cliente potencial. Lo que pasa después de ese primer mensaje también se puede mejorar, y también es parte del trabajo.

## Cerrar el círculo completo

Mi trabajo no es solo bajar el costo por resultado. Es insistir en cerrar ese círculo completo: qué pasó con ese cliente potencial después, y cómo se atiende, para ajustar la campaña con datos reales de venta, no solo con datos de Meta.

Si generas clientes potenciales pero no sabes qué pasa con ellos después, ese es el primer número que deberías empezar a medir.
    `,
    image: '/blog/post_cliente_potencial.png',
    date: '2026-07-23',
    category: 'estrategia',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'atribucion-y-base-de-datos',
    slug: 'atribucion-de-ventas-y-base-de-datos-whatsapp',
    title: 'Cómo saber cuántas ventas vienen de tus anuncios',
    excerpt: 'Un cliente vende más desde que trabajamos juntos, pero no sabe cuántas de esas ventas vienen de la campaña. Cómo medirlo con una base de datos de WhatsApp.',
    content: `
# Cómo saber cuántas ventas vienen de tus anuncios

Un cliente lleva más ventas desde que trabajamos juntos. Eso lo sabe. Lo que no sabe es cuántas de esas ventas vinieron de la campaña, y cuántas de otro canal.

Es algo que veo seguido: el negocio crece, la relación sigue, todos contentos — pero cuando pregunto "¿cuánto de esto fue por la pauta?", nadie tiene el número exacto. Sin ese dato, cada mes toca confiar en que la campaña está aportando, en vez de comprobarlo.

## El otro dato que se pierde

Hay otro dato que se pierde igual de seguido: los números de WhatsApp de las personas que escriben por la campaña.

Ahí hay un público hecho a la medida del negocio — se puede usar para crear una audiencia personalizada, o un público similar que ayuda a encontrar más gente parecida a la que ya compró. Se lo pido a los negocios con los que trabajo, mes tras mes. Casi nunca me lo entregan.

No es porque no quieran. Es que ese beneficio es para ellos — mejores campañas, más ventas —, no algo que la agencia necesite para cobrar. Y aun así, cuesta que se vuelva un hábito.

## No es un problema de marketing

Estos dos puntos no son un problema de marketing. Son un problema de cómo el negocio organiza su propia información.

Y mientras no se resuelvan, la campaña sigue funcionando a ciegas en dos frentes: no sabe cuánto realmente vende, y no aprovecha a quien ya le compró para encontrar más clientes iguales.
    `,
    image: '/blog/post_atribucion_bd.png',
    date: '2026-07-27',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'estacionalidad-misma-fecha-un-ano-despues',
    slug: 'misma-fecha-un-ano-despues-resultados-opuestos',
    title: 'Fechas comerciales en Colombia: misma campaña, resultados opuestos',
    excerpt: 'Repetimos las campañas de día de la madre y San Valentín de una repostería un año después. Una bajó el costo a la mitad y la otra subió. Qué lo explicó.',
    content: `
# Fechas comerciales en Colombia: misma campaña, resultados opuestos

Repetimos las mismas campañas, en las mismas fechas comerciales, un año después, en una repostería. En una fecha, el costo bajó a la mitad. En la otra, subió. El dato que explica la diferencia no fue el presupuesto — fue los días que estuvo encendida cada una.

## Día de la madre

En 2025 estuvo activa 6 días y conseguimos 77 conversaciones de WhatsApp por $176.903 COP, a $2.297 COP cada una. Este año, activa los mismos 6 días, conseguimos 66 conversaciones invirtiendo menos de la mitad — $83.503 COP, a $1.265 COP cada una. Casi la mitad de costo, con la misma duración.

## San Valentín

En 2025 estuvo activa 7 días y conseguimos 49 conversaciones por $88.303 COP, a $1.802 COP cada una. Este año, con una inversión casi igual ($88.564 COP), la campaña solo estuvo activa 5 días — y conseguimos menos conversaciones (42) a un costo más alto: $2.109 COP.

## La diferencia real

Cuando la duración se mantiene igual, el sistema tiene el mismo tiempo para aprender y ajustar la entrega. Cuando se comprime — el mismo dinero en menos días —, se le quita al algoritmo el margen para optimizar, y el costo sube.

También cambió la cantidad de creativos (10 → 8 en día de la madre, 8 → 10 en San Valentín), pero eso no explica el resultado — en la fecha que mejoró corrieron menos piezas, no más. Lo que sí explica el mejor costo en día de la madre es que ya teníamos un año de aprendizaje sobre qué funciona en ese nicho para esa fecha: las piezas de este año, aunque fueron menos, ya no eran apuestas a ciegas.

Aun así, la variedad de creativos importa — sobre todo la primera vez que se corre una fecha, sin ese historial: ahí, si lanzas con una única pieza y falla, se pierde la fecha completa.

---

*Datos anonimizados por sector, sin nombres de clientes reales.*
    `,
    image: '/blog/post_estacionalidad_nelu.png',
    date: '2026-07-29',
    category: 'casos',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'variedad-creativa-sin-margen-de-error',
    slug: 'dos-creativos-sin-margen-de-error',
    title: 'Pocos creativos en Meta Ads: la misma clínica, 3 veces más cara',
    excerpt: 'Dos campañas de una misma clínica, con solo 2 creativos cada una: una cerró en $3.112 COP por conversación y la otra en $8.702 COP. Por qué pasó.',
    content: `
# Pocos creativos en Meta Ads: la misma clínica, 3 veces más cara

Dos campañas de la misma cuenta (una clínica de estética), mismo objetivo, mismas semanas de julio, cada una con solo 2 creativos corriendo. Una terminó en $3.112 COP por conversación de WhatsApp. La otra, en $8.702 COP — casi 3 veces más cara.

## Campaña A — tráfico general

Corrió con 2 variantes del mismo reel: una cerró en $5.363 COP por conversación, la otra en $2.212 COP. Ambas funcionaron razonablemente bien, y el promedio quedó en $3.112 COP.

## Campaña B — láser

También corrió con 2 piezas: una imagen estática con precios y un reel (duplicado en dos copias). La imagen tuvo un CTR de apenas 0,71% — los reels llegaron a 1,83% y 2,13% — y terminó costando $12.467 COP por conversación. Esa sola pieza arrastró el promedio de toda la campaña a $8.702 COP.

## Por qué insistimos en más variedad

Antes de lanzar, siempre recomendamos correr con más variedad. Pero hay clientes que prefieren arrancar con pocas piezas — por tiempo, por presupuesto, o porque ya tienen el contenido listo. Los números de arriba son exactamente la razón por la que insistimos en lo contrario.

Lo vemos en tiempo real en otra cuenta: un consultorio de medicina estética lanzó hace unos días una campaña con también solo 2 creativos. Uno de ellos (una imagen con el precio de un tratamiento) ya lleva invertidos casi $19.400 COP sin una sola conversación — casi un tercio del presupuesto de la campaña sin ningún resultado que mostrar.

Con 2 creativos, no hay margen: si uno no conecta, se lleva una porción grande del presupuesto y del promedio final con él. Con más variantes corriendo, una pieza floja pesa menos en el resultado total — y el algoritmo tiene más opciones entre las cuales encontrar la que sí funciona.

---

*Datos anonimizados por sector, sin nombres de clientes reales.*
    `,
    image: '/blog/post_variedad_creativa.png',
    date: '2026-07-31',
    category: 'educativo',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'alcance-vs-venta-carousel',
    slug: 'el-costo-de-alcance-no-es-el-costo-de-venta',
    title: 'Costo por resultado en Meta Ads: alcance no es lo mismo que venta',
    excerpt: 'Dos campañas reales: $2.963 COP y $19.368 COP por resultado. No es el creativo ni el público: son objetivos distintos que no se pueden comparar.',
    content: `
# Costo por resultado en Meta Ads: alcance no es lo mismo que venta

Dos campañas reales. Dos "costos por resultado" completamente distintos: $2.963 COP y $19.368 COP.

A simple vista, parece que una salió carísima y la otra, un regalo. No es por el creativo, ni por el público, ni porque una cuenta esté mejor optimizada que la otra.

## Lo que no explica la diferencia

Ya descartamos las hipótesis obvias: no es el mejor creativo, no es un público más barato, no es que una cuenta esté mal optimizada. Esa es la única variable que cambió: **objetivos distintos**.

Es que son objetivos distintos: una paga por atención (que la vea la mayor cantidad de gente posible). La otra paga por una decisión de compra (que alguien escriba para comprar).

Comparar el costo de una contra la otra es comparar el precio de un afiche en la calle contra el de una venta cerrada.

## Los números reales

**Reconocimiento · un restaurante:** $2.963 COP por persona alcanzada, 205.006 personas alcanzadas.

**Ventas/interacción · una clínica dental:** $19.368 COP por conversación con intención de compra, 20 conversaciones de WhatsApp.

## El problema no es el precio

El problema no es que la campaña esté cara. Es comparar objetivos que no se pueden comparar.

---

*Datos anonimizados por sector, sin nombres de clientes reales.*
    `,
    image: '/blog/carousel_alcance_vs_venta_1.png',
    images: [
      '/blog/carousel_alcance_vs_venta_2.png',
      '/blog/carousel_alcance_vs_venta_3.png',
      '/blog/carousel_alcance_vs_venta_4.png',
      '/blog/carousel_alcance_vs_venta_5.png',
      '/blog/carousel_alcance_vs_venta_6.png',
      '/blog/carousel_alcance_vs_venta_7.png',
    ],
    date: '2026-08-03',
    category: 'educativo',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'segmentacion-supuestos-vs-datos',
    slug: 'suponiamos-que-sabiamos-quien-era-el-publico',
    title: 'Edad y género del público en Meta Ads: supuestos vs. datos',
    excerpt: 'Le dimos más presupuesto al público que "hacía sentido" y no fue el que más interactuó. Lo que mostró el desempeño por edad y género de una clínica de estética.',
    content: `
# Edad y género del público en Meta Ads: supuestos vs. datos

Le dimos más presupuesto al público que "hacía sentido". No fue el que más interactuó.

En una clínica de estética, revisamos el desempeño por edad y género de los últimos 3 meses. La cuenta le puso el 70% del presupuesto a mujeres — es el público que uno asumiría para este tipo de negocio. Pero los hombres, con menos de un tercio del presupuesto, tuvieron un CTR de 5,75% frente a 3,53% de las mujeres.

## Por edad pasa algo parecido

El segmento de 65+ tuvo el CTR más alto (7,73%), casi el doble que el de 18-24 (3,77%) — y es el que menos presupuesto y alcance recibió.

## Lo que esto significa (y lo que no)

No es que haya que abandonar al público "obvio". Es que los supuestos sobre quién va a responder mejor no siempre coinciden con lo que dicen los datos — y la única forma de saberlo es mirar la segmentación real de cada cuenta, no asumirla.

---

*Datos anonimizados por sector, sin nombres de clientes reales.*
    `,
    image: '/blog/post_segmentacion_audiencia.png',
    date: '2026-08-05',
    category: 'educativo',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'facebook-vs-instagram-mismo-presupuesto',
    slug: 'facebook-vs-instagram-mismo-presupuesto',
    title: 'Facebook o Instagram: ¿cuál es mejor para tu publicidad?',
    excerpt: 'Misma cuenta, mismos 3 meses: Facebook se llevó el 62% del presupuesto y llegó a 31.800 personas; Instagram, a 8.349. El caso de una clínica de estética.',
    content: `
# Facebook o Instagram: ¿cuál es mejor para tu publicidad?

Misma cuenta. Mismos 3 meses. Dos plataformas con resultados muy distintos.

En una clínica de estética, revisamos cómo rindió el mismo presupuesto de anuncios según la plataforma. Facebook se llevó el 62% del presupuesto y llegó a 31.800 personas, con un CTR de 5,22% y un CPM de $5.633 COP. Instagram, con el 38% restante, llegó a solo 8.349 personas, con CTR de 2,31% y un CPM de $11.882 COP: más del doble de caro por cada mil impresiones.

## La suposición común

Para un negocio de estética, la suposición común sería que Instagram manda. Acá pasó lo contrario.

## No es una regla general

No es una regla que aplique a cualquier cuenta — es la razón por la que revisamos el desempeño por plataforma en cada cuenta en vez de asumirlo por el tipo de negocio.

---

*Datos anonimizados por sector, sin nombres de clientes reales.*
    `,
    image: '/blog/post_facebook_vs_instagram.png',
    date: '2026-09-03',
    category: 'educativo',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'venta-entradas-evento-b2b-chile',
    slug: 'vender-entradas-evento-b2b-chile-meta-ads',
    title: 'Cómo vender entradas para un evento B2B con Meta Ads: caso Chile',
    excerpt: 'En 19 días vendimos 21 entradas para un evento B2B de energías renovables en Chile, a $17,29 USD cada una y con un ROAS de 7,58x. Así lo hicimos.',
    content: `
# Cómo vender entradas para un evento B2B con Meta Ads: caso Chile

Un evento presencial de nicho no se llena solo con ganas — se llena con datos.

Hace poco cerramos una campaña para vender entradas a un evento B2B en Chile, enfocado en energías limpias y renovables. Público específico, nada masivo: nadie compra una entrada así porque sí.

## Los números

En 19 días de campaña conseguimos 21 entradas vendidas, a un costo por venta de $17,29 USD, con un ROAS de 7,58x — por cada dólar invertido en Meta Ads, recuperamos casi 8 en ventas de entradas.

## Por qué funcionó

No fue alcance masivo ni un público genérico. Fue segmentación fina, una oferta clara, y una campaña optimizada para que la gente compre — no solo para que la gente vea.

Vender entradas a un evento presencial en otro país, con un público de nicho, también se puede hacer con Meta Ads bien configurado.

---

*Datos reales de campaña, cifras en USD según el reporte de Meta Ads.*
    `,
    image: '/blog/post_evento_chile_energias.png',
    date: '2026-09-15',
    category: 'casos',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'conjuntos-dos-vendedores',
    slug: 'conjuntos-de-anuncios-dos-vendedores',
    title: 'Cuántos conjuntos de anuncios usar en una campaña de Meta Ads',
    excerpt: 'Un conjunto Advantage+ y otro con intereses o públicos similares no son el mismo anuncio duplicado: son dos vendedores buscando clientes distintos.',
    content: `
# Cuántos conjuntos de anuncios usar en una campaña de Meta Ads

Cuando prendemos varios conjuntos de anuncios en una misma campaña, no estamos duplicando el mismo anuncio. Estamos poniendo a trabajar a dos vendedores distintos, cada uno con su propio criterio.

## El vendedor sin instrucciones: Advantage+

A un conjunto — el de Advantage+ — casi no le damos instrucciones. Es como un vendedor al que le decimos "consígueme clientes" y dejamos que él decida, con toda la información que tiene, quién es la persona que más probablemente va a comprar.

## El vendedor con instrucciones puntuales

Al otro — intereses, público personalizado o similar — sí le damos instrucciones puntuales. Es como un vendedor al que le dices exactamente qué tipo de cliente buscar: esta edad, este comportamiento, esta similitud con los que ya compraron.

## Ninguno es mejor que el otro

Cada uno trae un cliente distinto — uno consigue una venta que el otro nunca hubiera tocado, porque estaba buscando en un lugar diferente.

Por eso casi nunca dejamos corriendo un solo tipo de conjunto en una campaña. No es redundancia: es tener más de un vendedor buscando al mismo tiempo, cada uno mirando un ángulo distinto del mercado.
    `,
    image: '/blog/post_dos_vendedores_conjuntos.jpg',
    date: '2026-09-21',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'anuncios-herramientas-vendedor',
    slug: 'anuncios-herramientas-del-vendedor',
    title: 'Cuántos anuncios poner en una campaña de Meta Ads',
    excerpt: 'Un solo anuncio es como mandar a un vendedor con un solo discurso. Por qué varias piezas, ángulos y formatos encuentran más rápido al cliente.',
    content: `
# Cuántos anuncios poner en una campaña de Meta Ads

Si los conjuntos de anuncios son vendedores distintos, cada uno con su propio criterio, los anuncios que le damos a cada vendedor son sus herramientas.

## Un solo anuncio, un solo discurso

Dar un solo anuncio es como mandar a un vendedor a la calle con un solo discurso memorizado. No importa con quién hable — usa las mismas palabras, el mismo gancho, el mismo argumento. A algunos les va a funcionar. A la mayoría, no.

## Varias piezas, una caja de herramientas

Cuando le damos varias piezas — distintos ángulos, formatos, mensajes — le estamos dando una caja de herramientas en vez de un solo martillo. Ese vendedor prueba con cada cliente cuál herramienta conecta: a uno le convence ver el precio de una vez, a otro necesita ver el producto en uso, a otro le llega más un testimonio real.

## El error más común

Es el error que más vemos cuando un dueño de negocio arma su propia campaña: sube un solo anuncio — a veces ni pensado para vender, solo una foto del producto — y espera que le hable a todo el mundo por igual.

Mientras más herramientas le demos a cada vendedor, más rápido encuentra la que cierra la venta. Menos herramientas, más tiempo (y presupuesto) buscando a ciegas.
    `,
    image: '/blog/post_herramientas_vendedor.jpg',
    date: '2026-09-23',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'humanos-no-robots',
    slug: 'no-le-vendes-a-un-robot',
    title: 'Por qué la gente no compra la primera vez que ve tu anuncio',
    excerpt: 'Casi nadie compra la primera vez que ve un anuncio: lo ve varias veces y decide días después. Por qué la pauta tiene que ser constante.',
    content: `
# Por qué la gente no compra la primera vez que ve tu anuncio

Hablamos de los conjuntos de anuncios como vendedores, y de los anuncios como sus herramientas. Falta el otro lado: el cliente. Porque muchas veces se nos olvida que le estamos vendiendo a humanos, no a robots.

## La expectativa equivocada

Es un error común: como es la plata del dueño del negocio, su anuncio, su empresa, espera que el anuncio aparezca una vez y la persona compre de inmediato. Así no funciona.

## Lo que pasa en la cabeza del cliente

Detrás de cada clic hay una persona con psicología del consumidor, comportamiento de compra y procesos mentales que no se saltan solo porque el anuncio es bueno. Hay neuromarketing de por medio: la mente no decide comprar apenas ve un anuncio — lo procesa, lo compara, lo duda, lo posterga.

La mayoría de las personas no compran la primera vez que ven un anuncio. Lo ven una, dos, tres, hasta cuatro veces al día — y toman la decisión tres días después. O cinco. U ocho. O diez.

## Presencia sostenida, no un disparo único

Por eso es tan importante estar presente en redes con pauta de forma sostenida. No es un anuncio compitiendo por un clic: es acompañar el proceso real que hace un humano antes de decidir comprar.

Entender cómo piensa y decide una persona no es un detalle técnico. Es la diferencia entre un anuncio que se ve y uno que realmente vende.
    `,
    image: '/blog/post_humanos_no_robots.jpg',
    date: '2026-09-25',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'camino-real-del-cliente',
    slug: 'el-camino-real-antes-de-una-compra',
    title: 'Cuántas veces ve alguien tu anuncio antes de comprar',
    excerpt: 'Un cliente puede ver tu anuncio 15 o 20 veces, entre mil interrupciones, antes de verlo completo y decidir. Así es el camino real hacia una compra.',
    content: `
# Cuántas veces ve alguien tu anuncio antes de comprar

Un cliente no compra la primera vez que ve tu anuncio. Este es el camino real que puede recorrer antes de decidir — con toda la vida real metida en el medio.

## Cuatro intentos, cuatro interrupciones

Lo ve la primera vez, pero le entra un mensaje de WhatsApp y sale corriendo sin terminar de verlo. Días después lo vuelve a ver, pero suena el teléfono. Otro día se acuerda que tenía que revisar otra red social y se va. Otro día más, va manejando y bloquea el celular sin querer.

## Y sigue pasando, una y otra vez

Puede verlo 15, 20 veces, en medio de mil interrupciones distintas — hasta que un día, sin ninguna interrupción, lo ve completo. Ya conoce la marca, el producto, lo que ofreces, porque lleva días viéndolo. Y ese día está mucho más cerca de comprar.

## Eso no pasa solo

Pasa porque la marca estuvo presente, una y otra vez, el tiempo suficiente. Así funciona el comportamiento real de una persona en redes — no un robot que decide apenas ve un anuncio.
    `,
    image: '/blog/carrusel_camino_cliente_1.jpg',
    images: [
      '/blog/carrusel_camino_cliente_2.jpg',
      '/blog/carrusel_camino_cliente_3.jpg',
      '/blog/carrusel_camino_cliente_4.jpg',
      '/blog/carrusel_camino_cliente_5.jpg',
    ],
    date: '2026-09-28',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'primera-campana-no-es-la-definitiva',
    slug: 'la-primera-campana-no-es-la-definitiva',
    title: 'La primera campaña no es la definitiva: 30% menos en 2 meses',
    excerpt: 'Una campaña de armonización facial pasó de $2.573 a $1.800 COP por conversación de WhatsApp en dos meses, sin cambiar la oferta. Así la optimizamos.',
    content: `
# La primera campaña no es la definitiva: 30% menos en 2 meses

Una campaña de armonización facial que manejamos arrancó en enero con un costo de $2.573 COP por conversación de WhatsApp. En marzo, la misma campaña — mismo cliente, mismo objetivo, mismo público base — bajó a $1.800 COP. Una reducción del 30% en dos meses, sin cambiar de servicio ni de oferta.

## Los números

- **Enero:** $2.573 COP por conversación
- **Febrero:** $1.952 COP por conversación
- **Marzo:** $1.800 COP por conversación

## Qué cambió en el medio

No fue el presupuesto ni el público. Fue optimización constante: revisar qué creativos estaban funcionando y cuáles no, pausar los que no conectaban, ajustar la segmentación con lo que el algoritmo iba aprendiendo campaña tras campaña, y darle tiempo a la fase de aprendizaje antes de sacar conclusiones.

## Mejora continua, no un botón de encendido

Es un error común esperar que la primera versión de una campaña sea la definitiva. Casi nunca lo es. Meta Ads no es un botón de encender y listo — es un proceso de mejora continua, semana a semana.

Si tu campaña tiene el mismo costo por resultado desde el día uno, lo más probable es que nadie la esté optimizando.

---

*Es la misma cuenta del caso [Dos campañas distintas subieron de costo el mismo mes](/blog/evolucion-mensual-dos-campanas-mismo-costo), donde mostramos qué pasó en los meses siguientes. Datos anonimizados por sector, sin nombres de clientes reales.*
    `,
    image: '/blog/post_optimizacion_costo_conversacion.jpg',
    date: '2026-10-06',
    category: 'casos',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'dejen-trabajar-al-experto',
    slug: 'por-que-todos-creen-que-saben-de-marketing',
    title: '¿Por qué todos creen que saben de marketing?',
    excerpt: 'Qué hace una agencia de marketing digital y por qué hay que dejarla trabajar: el gusto del dueño no es el del cliente que compra, y cuando decide, los resultados bajan.',
    content: `
# ¿Por qué todos creen que saben de marketing?

Nos pasa muy seguido: una empresa nos contrata, y en la primera reunión ya nos está diciendo exactamente qué anuncio poner, qué público usar y qué presupuesto mover. Ahí nos hacemos dos preguntas.

## Dos preguntas

La primera: si ya sabes qué hacer, ¿para qué nos contratas?

La segunda, y la que de verdad importa: si contratas una agencia de marketing, es para que la dejes trabajar. Para eso somos los expertos.

## El gusto del dueño no es el gusto del mercado

Casi siempre esa opinión viene desde el gusto personal: "no me gusta ese color", "esa letra no me convence", "esa edición no es mi estilo". El problema es que el gusto del dueño del negocio no es el gusto del cliente que tiene que comprarle.

Cuando esa opinión personal termina decidiendo la estrategia, los resultados bajan, porque se está optimizando para agradar a una sola persona, no al mercado.

## Contexto sí, dictar la estrategia no

No decimos que el cliente no deba opinar. Conoce su negocio mejor que nadie, y esa parte es clave. Pero una cosa es dar contexto del negocio, y otra muy distinta es dictar la estrategia de algo que no es tu oficio, basado en tu gusto personal.

Los mejores resultados que hemos tenido no fueron con el cliente que más opinaba. Fueron con el que confió, dio el contexto y nos dejó trabajar.
    `,
    image: '/blog/post_dejen_trabajar_al_experto.jpg',
    date: '2026-10-13',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'doctores-del-mercado',
    slug: 'somos-los-doctores-del-mercado',
    title: 'Somos los doctores del mercado: primero diagnóstico, después receta',
    excerpt: 'Ningún médico receta sin preguntar. Así hacemos el diagnóstico de marketing antes de tocar una campaña: "necesito vender más" es el síntoma, no el diagnóstico.',
    content: `
# Somos los doctores del mercado: primero diagnóstico, después receta

Respondiendo los comentarios de [¿Por qué todos creen que saben de marketing?](/blog/por-que-todos-creen-que-saben-de-marketing), nos quedó dando vueltas una idea: en marketing deberíamos trabajar como los doctores.

## Nadie receta sin preguntar

Llegas al médico y le dices qué te duele. Él no te mira dos segundos y te dice "tómese esto". Te pregunta desde cuándo te duele, dónde, qué has probado, qué cambió. Y solo después de eso te dice qué hacer.

Con un negocio pasa igual.

## El síntoma no es el diagnóstico

Un cliente llega y nos dice qué le duele: "necesito vender más", "nadie me conoce", "invierto en publicidad y no veo números". Eso es el síntoma. No es el diagnóstico.

## Las preguntas antes de la campaña

Antes de tocar una campaña, preguntamos:

- ¿Qué vendes y a quién?
- ¿Cuánto vale para ti un cliente nuevo?
- ¿Qué has probado y qué pasó?
- ¿Dónde se pierde la gente: no te escribe, te escribe y no compra, o compra una vez y no vuelve?

Dos negocios pueden decir "necesito vender más" y necesitar cosas totalmente distintas. Uno necesita que lo conozcan. El otro ya tiene tráfico, pero lo pierde en el WhatsApp.

## Recetar sin diagnosticar sale caro

Recetar sin diagnosticar es la forma más rápida de gastar plata en publicidad sin resultados.

Por eso somos los doctores del mercado: primero escuchamos, después preguntamos, y solo entonces decidimos el camino.
    `,
    image: '/blog/post_doctores_del_mercado.jpg',
    date: '2026-10-15',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'evento-b2b-mexico-resultados',
    slug: 'evento-b2b-mexico-triple-de-ventas',
    title: 'Evento B2B en México con Meta Ads: 60 entradas y ROAS de 10x',
    excerpt: 'En Chile vendimos 21 entradas a $17,29 USD cada una. En México, para el mismo tipo de evento B2B, 60 entradas a $7,09 USD cada una, con un ROAS de 10x en 20 días.',
    content: `
# Evento B2B en México con Meta Ads: 60 entradas y ROAS de 10x

- **Chile:** 21 entradas vendidas a $17,29 USD cada una.
- **México:** 60 entradas a $7,09 USD cada una.

Mismo tipo de evento B2B, mismo público de nicho, otro país.

## De dónde partimos

En agosto cerramos la [campaña de Chile](/blog/vender-entradas-evento-b2b-chile-meta-ads) con un ROAS de 7,58x. Nos pareció un buen resultado.

## Los números de México

En septiembre nos tocó el mismo reto en México. En 20 días de campaña:

- **60 entradas vendidas**
- **$7,09 USD por venta**
- **ROAS de 10x:** por cada dólar invertido en Meta Ads, volvieron 10 en ventas.

Casi el triple de ventas, a menos de la mitad del costo por venta.

## Punto de partida, no receta

No fue un presupuesto gigante. Fue usar lo que aprendimos en Chile como punto de partida, sin casarnos con eso.

Y eso fue lo que más nos sorprendió: varias de las cosas que ganaron en Chile, en México perdieron. El público que mejor funcionó en un país no fue el mismo en el otro, y un anuncio que casi no vendió en Chile terminó siendo de los mejores en México.

---

*Datos reales de campaña, cifras en USD según el reporte de Meta Ads. Datos anonimizados, sin nombres de clientes.*
    `,
    image: '/blog/post_evento_mexico_resultados.jpg',
    date: '2026-10-20',
    category: 'casos',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'culpa-segmentacion',
    slug: 'tu-campana-no-vende-no-es-la-segmentacion',
    title: '¿Tu campaña no vende? Casi nunca es la segmentación',
    excerpt: '"Cambie la segmentación" es lo primero que nos piden cuando una campaña de Meta Ads no vende. Casi nunca es el problema: la venta suele perderse después del clic, en el WhatsApp.',
    content: `
# ¿Tu campaña no vende? Casi nunca es la segmentación

"Cambie la segmentación."

Es lo primero que nos piden cuando una campaña no vende. Y casi nunca es el problema.

## Importa, pero no es lo que más pesa

En TikTok y YouTube todo el mundo habla de segmentación como si fuera lo único que importa. Es importante, sí. Pero no es lo que más pesa.

Lo que más pesa es el anuncio que la persona ve. Ahí empieza el camino hacia la venta. Y ese camino no termina en Meta Ads: sigue en tu WhatsApp, en tu página web, en tu precio y en tu oferta.

## Dónde se pierde la venta

Puedes tener la segmentación perfecta y los mejores anuncios. La campaña puede estar trayendo gente interesada todos los días. Pero no vas a vender, con esa segmentación ni con ninguna otra, si:

- Te escriben y les respondes al día siguiente.
- La página no deja comprar fácil.
- Tu oferta está muy por encima de la competencia sin una buena razón.

## Culpar a lo que no se ve

Muchas veces le mostramos la segmentación al dueño del negocio, está bien hecha, y aun así la respuesta es "cambiémosla". Es más fácil culpar a algo que no se ve que revisar cómo se está atendiendo a los clientes que ya llegaron.

Antes de pedir que cambien la segmentación, revisa qué pasa después del clic. Muchas veces la venta no se pierde en el anuncio. Se pierde en tu WhatsApp.
    `,
    image: '/blog/post_culpa_segmentacion.jpg',
    date: '2026-10-22',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'alerta-navegacion-productos',
    slug: 'navegacion-de-productos-meta-como-desactivarla',
    title: 'Navegación de productos de Meta: cómo saber si está activa y desactivarla',
    excerpt: 'Desde el 28 de octubre de 2026 Meta activó la navegación de productos en anuncios que ya estaban corriendo. Cómo revisar si tus anuncios la tienen, cómo desactivarla ahora y cuándo vale la pena probarla.',
    content: `
# Navegación de productos de Meta: cómo saber si está activa y desactivarla

Desde el 28 de octubre de 2026, Meta empezó a activar la "navegación de productos" en anuncios que ya estaban corriendo en Facebook e Instagram. Si no la desactivaste antes de esa fecha, es probable que tus anuncios la tengan encendida.

## Qué es la navegación de productos

Cuando alguien toca tu anuncio, en vez de llegar directo a tu página, Meta le puede mostrar primero, dentro de Facebook o Instagram, información del producto y otras sugerencias.

Meta dice que esto sube las conversiones un 3%. Es un dato de su propio experimento. Puede ser cierto, pero lo dice el que gana si la gente se queda más tiempo dentro de su app.

## Por qué la desactivamos en nuestras cuentas

El problema no es la función. Es que se encendió por defecto en campañas que ya estaban funcionando, sin que nadie la hubiera probado.

Piensa en un negocio que tiene en su página el precio, la oferta, el formulario o el botón de WhatsApp bien puestos. Esa página se trabajó para vender. Si la persona se queda viendo sugerencias dentro de Instagram, puede que nunca llegue ahí.

## Cómo saber si tus anuncios la tienen activa

El aviso de Meta traía un botón para rechazar el cambio, pero solo funcionaba antes del 28 de octubre. Si no lo usaste, revisa anuncio por anuncio:

1. Entra al administrador de anuncios y abre la edición del anuncio.
2. Revisa la sección de **destino** y las opciones de **Advantage+ Creative** (mejoras automáticas del creativo).
3. Busca la opción de navegación de productos y mira si está encendida.

Si manejas muchos anuncios, empieza por los que más presupuesto tienen.

## Cómo desactivarla

En esa misma configuración, apaga la opción y publica el cambio. Ten en cuenta:

- **Revisa también los anuncios nuevos.** Meta no ha aclarado si los anuncios que se crean ahora la traen encendida, así que vale la pena mirarlo cada vez que publicas uno.
- **Si manejas varias cuentas,** revisa cada una por separado. No hay confirmación de que un cambio aplique a todas.

## Si la quieres probar

Pruébala en un solo anuncio y compara contra los datos que ese mismo anuncio tenía antes: costo por resultado, clics hacia tu página y, sobre todo, ventas o mensajes reales. Si mejora, la dejas. Si no, la apagas. La decisión la toman los números, no la configuración por defecto.

Lo que funciona no se toca sin probar. Ni por nosotros, ni por Meta.
    `,
    image: '/blog/post_alerta_navegacion_productos.jpg',
    date: '2026-10-23',
    updated: '2026-12-10',
    category: 'tendencia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'evento-b2b-mexico-publicos',
    slug: 'publico-advantage-o-segmentacion-mexico',
    title: '¿Público Advantage+ o segmentación? 48 ventas contra 12',
    excerpt: 'En Chile ganó el público personalizado. En México, con el mismo presupuesto, Advantage+ vendió 48 entradas a $4,43 USD y el personalizado 12 a $17,72 USD. Por qué dejamos varios públicos encendidos.',
    content: `
# ¿Público Advantage+ o segmentación? 48 ventas contra 12

En Chile ganó el público personalizado. En México perdió 4 a 1.

## Lo que decía la campaña anterior

En la [campaña de Chile](/blog/vender-entradas-evento-b2b-chile-meta-ads), el público que más vendió fue el personalizado: bases de datos, públicos similares e intereses. Advantage+ quedó de segundo.

Con ese dato, lo lógico en México era apostarle todo al público personalizado. No lo hicimos. Dejamos los dos encendidos, con el mismo presupuesto cada uno.

## Lo que pasó en México

Pasó exactamente lo contrario:

- **Advantage+:** 48 ventas, a $4,43 USD cada una, ROAS de 17x.
- **Público personalizado:** 12 ventas, a $17,72 USD cada una, ROAS de 3x.

Mismo presupuesto, cuatro veces más ventas.

Si le hubiéramos puesto todo el presupuesto al público que ganó en Chile, a ese costo por venta habríamos vendido como mucho unas 24 entradas. Se vendieron 60.

## Por qué dejamos varios públicos encendidos

Siempre que el presupuesto lo permite, dejamos dos, tres o cuatro públicos encendidos al mismo tiempo. Los datos de una campaña anterior dan una guía, un punto de partida. Pero no garantizan que el siguiente mercado vaya a reaccionar igual.

Un mercado no es una copia del otro. Y la única forma de saberlo es dejar que los datos de ese mercado hablen.

---

*Segunda parte de la serie. La primera: [Evento B2B en México con Meta Ads: 60 entradas y ROAS de 10x](/blog/evento-b2b-mexico-triple-de-ventas). Cifras en USD según el reporte de Meta Ads.*
    `,
    image: '/blog/post_evento_mexico_publicos.jpg',
    date: '2026-10-27',
    category: 'casos',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'prometer-resultados',
    slug: 'agencia-puede-garantizar-resultados',
    title: '¿Una agencia puede garantizar resultados? Por qué no prometemos ventas',
    excerpt: '"Invierte esto con nosotros y vas a tener 200 clientes." Por qué no le prometemos a ningún cliente un número exacto de ventas, y qué mostramos en cambio: escenarios con datos reales.',
    content: `
# ¿Una agencia puede garantizar resultados? Por qué no prometemos ventas

No le prometemos a ningún cliente una cantidad exacta de ventas. Nunca.

"Invierte esto con nosotros y vas a tener 200 clientes." Esa frase la usan muchas agencias, traffickers y freelancers para cerrar un contrato. No estamos de acuerdo, y no es por falta de confianza en lo que hacemos.

## Nadie controla el mercado

Podemos hacer una campaña perfecta: buena segmentación, buenos anuncios, todo bien configurado. Y aun así pueden pasar cosas que no dependen de nadie. Lo vimos hace poco en Colombia con el terremoto: en momentos así, la gente simplemente no está pensando en comprar. O la competencia saca una oferta mejor. O el precio no convence.

Prometer un número exacto es venderle a la empresa algo que nadie le puede asegurar.

## La promesa daña el mercado

Después esos clientes llegan desconfiados, a la defensiva, queriendo invertir mucho menos y comparando todo con lo que "les prometieron" en otro lado. Es muy difícil trabajar bien con alguien a quien ya le quemaron la confianza.

## Lo que sí hacemos

- Mostrar escenarios con datos reales.
- Explicar qué esperamos y por qué.
- Optimizar semana a semana para acercarnos al mejor resultado posible.

Preferimos perder un cliente por no prometerle 200 resultados, que ganarlo con una promesa que no podemos cumplir.
    `,
    image: '/blog/post_prometer_resultados.jpg',
    date: '2026-10-29',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'evento-b2b-mexico-creativos',
    slug: 'no-apagues-anuncios-que-no-venden',
    title: '¿Apagar los anuncios que no venden? Por qué los dejamos encendidos',
    excerpt: 'Un reel de testimonios tuvo un ROAS de 65x con una sola venta. Meta le da la venta al último anuncio, pero los anteriores también trabajaron. Por qué no apagamos anuncios si no vamos a agregar nuevos.',
    content: `
# ¿Apagar los anuncios que no venden? Por qué los dejamos encendidos

Un anuncio de una campaña que manejamos en México tuvo un ROAS de 65x.

Antes de que alguien se emocione: fue una sola venta, con 3 dólares de gasto. No es un dato para sacar conclusiones. Pero sí confirma algo en lo que creemos hace rato.

## El último anuncio se lleva el crédito

Lo más probable es que esa persona ya hubiera visto otros anuncios de la campaña: el banner general, otra imagen, algún reel. Y no compró. Tal vez no estaba convencida, no sabía si podía asistir, o la razón que sea. Hasta que le apareció ese reel de testimonios, y ahí sí tomó la decisión.

Meta le da la venta al último anuncio. Pero eso no quiere decir que los anteriores no hayan hecho su trabajo.

## Por qué no apagamos anuncios

No apagamos anuncios si no vamos a agregar nuevos. Si casi no están consumiendo presupuesto, ¿para qué apagarlos? Dejarlos encendidos le da más herramientas al algoritmo para mostrarle a cada persona el mensaje que le termina de convencer.

## Lo que pasó entre Chile y México

En esta campaña pasó algo que lo confirma todavía más: el anuncio que en Chile vendió una sola entrada, en México fue el mejor de toda la campaña, con 24 ventas. Y los reels, que en Chile no vendieron nada, en México trajeron 12.

Los datos de una campaña anterior dan una luz, un camino para seguir. Pero cada mercado reacciona distinto, y la única forma de descubrirlo es darle variedad a la campaña.

---

*Tercera parte de la serie. Las anteriores: [60 entradas y ROAS de 10x](/blog/evento-b2b-mexico-triple-de-ventas) y [¿Público Advantage+ o segmentación?](/blog/publico-advantage-o-segmentacion-mexico).*
    `,
    image: '/blog/post_evento_mexico_creativos.jpg',
    date: '2026-11-03',
    category: 'casos',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'biblioteca-de-anuncios-meta',
    slug: 'biblioteca-de-anuncios-meta-ver-anuncios-competencia',
    title: 'Biblioteca de anuncios de Meta: cómo ver los anuncios de tu competencia',
    excerpt: 'Cómo usar la biblioteca de anuncios de Meta para ver gratis los anuncios de tu competencia en Facebook e Instagram: qué buscar, qué puedes ver y qué no.',
    content: `
# Biblioteca de anuncios de Meta: cómo ver los anuncios de tu competencia

Antes de armar una campaña, una de las primeras cosas que hacemos es mirar qué está anunciando la competencia. No hace falta adivinar ni pagar herramientas: Meta lo muestra gratis en su biblioteca de anuncios.

## Qué es la biblioteca de anuncios

Es una herramienta pública de Meta donde aparecen los anuncios que están corriendo en Facebook, Instagram, Messenger y la red de audiencias de Meta. Cualquier persona puede entrar, sin cuenta publicitaria y sin que el anunciante se entere: está en facebook.com/ads/library.

## Cómo buscar los anuncios de tu competencia

- **Paso 1.** Entra a la biblioteca y elige el país, por ejemplo Colombia.
- **Paso 2.** En la categoría deja "Todos los anuncios".
- **Paso 3.** Busca por el nombre de la página del negocio o por una palabra clave. Buscar "odontología pereira", por ejemplo, muestra decenas de anuncios activos de clínicas de la ciudad.
- **Paso 4.** Usa los filtros para quedarte con lo que te sirve: anuncios activos, plataforma, tipo de contenido (imagen o video) y fechas. También puedes cambiar el orden de los resultados y guardar la búsqueda para volver después.

Otro camino: desde la página de Facebook de cualquier negocio, en la sección de transparencia, hay un acceso directo a sus anuncios en la biblioteca.

## Qué puedes ver

- El texto, la imagen o el video de cada anuncio.
- El botón y a dónde lleva: WhatsApp, página web, formulario o perfil.
- Desde cuándo está en circulación.
- En qué plataformas aparece.
- Cuántas versiones del mismo anuncio está usando el negocio.

## Qué no puedes ver

Para anuncios comerciales en Colombia, la biblioteca no muestra cuánto invierte la competencia, cuántas ventas le trae cada anuncio ni a quién lo está mostrando. Esos datos solo los tiene el anunciante. Por eso la biblioteca sirve para entender el mercado, no para copiar resultados.

## Las señales que revisamos

- **Anuncios que llevan meses activos.** Nadie paga durante meses un anuncio que no le deja nada. Si un anuncio lleva mucho tiempo en circulación, probablemente está funcionando.
- **Cuántas piezas corren al mismo tiempo.** Un negocio con un solo anuncio y otro con quince están jugando partidos distintos.
- **La oferta y el precio.** Qué prometen, si muestran precio, si usan descuentos o fechas comerciales.
- **A dónde mandan a la gente.** WhatsApp, página web o formulario dicen mucho de cómo vende ese negocio.
- **Los ángulos.** Testimonios, antes y después, precio, urgencia: qué tipo de mensaje se repite en el sector.

## Los errores más comunes

- **Copiar el anuncio tal cual.** Lo que le funciona a otro negocio depende de su marca, su oferta y su atención. Usa la biblioteca como referencia, no como plantilla.
- **Asumir que activo es igual a rentable.** Un anuncio de hace seis días todavía no demuestra nada.
- **Mirar a un solo competidor.** Revisa varios del mismo sector y ciudad para ver patrones, no casos aislados.

Revisar la competencia es una parte de la [investigación de mercado que hacemos antes de pautar](/blog/investigacion-de-mercado-antes-de-pautar). La biblioteca te dice qué está haciendo el mercado. Lo que funcione para tu negocio lo deciden tus propios datos.
    `,
    image: '/blog/biblioteca-de-anuncios-meta.jpg',
    date: '2026-11-03',
    category: 'educativo',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'fechas-comerciales-colombia',
    slug: 'fechas-comerciales-colombia-2026-2027',
    title: 'Fechas comerciales en Colombia 2027 y Black Friday',
    excerpt: 'Calendario comercial de Colombia 2027: cuándo es Black Friday, Día de la Madre, Amor y Amistad y Navidad, cuándo empezar a pautar y lo que queda de 2026.',
    content: `
# Fechas comerciales en Colombia 2027 y Black Friday

Una fecha comercial no se gana el día de la fecha. Se gana en las semanas anteriores, cuando la gente empieza a buscar, comparar y decidir. Este es el calendario que usamos para planear las campañas de nuestros clientes en Colombia, con lo que queda de 2026 y todo 2027.

## Lo que queda de 2026

- **Black Friday: viernes 27 de noviembre.** Cyber Monday cae el lunes 30 de noviembre.
- **Día de las velitas: lunes 7 de diciembre.** Arranca la temporada navideña en serio.
- **Prima de diciembre: se paga a más tardar el 20 de diciembre.** Mucha gente compra justo después de recibirla.
- **Novenas: del 16 al 24 de diciembre.**
- **Navidad: 24 y 25 de diciembre.** Para regalos, la publicidad tiene que estar corriendo desde finales de noviembre.

## Enero a junio de 2027

- **Temporada escolar: enero y febrero.** Útiles, uniformes y matrículas para calendario A.
- **San Valentín: domingo 14 de febrero.** En Colombia pesa menos que Amor y Amistad, pero cada vez más negocios lo trabajan.
- **Día de la Mujer: lunes 8 de marzo.**
- **Semana Santa: del 21 al 28 de marzo.** Jueves y viernes santo son el 25 y 26. Buena fecha para turismo y restaurantes; mala para casi todo lo demás.
- **Día del Niño: sábado 24 de abril.**
- **Día de la Madre: domingo 9 de mayo.** De las fechas más fuertes del año para comercio, restaurantes, estética y regalos.
- **Día del Padre: domingo 20 de junio.**
- **Prima de junio: se paga a más tardar el 30 de junio.**

## Julio a diciembre de 2027

- **Vacaciones de mitad de año: finales de junio y julio.** En 2027 julio tiene dos puentes seguidos; los festivos del año están en [festivos en Colombia 2027](/blog/festivos-colombia-2027).
- **Amor y Amistad: sábado 18 de septiembre.** La fecha de regalos más importante del segundo semestre después de Navidad.
- **Halloween: domingo 31 de octubre.**
- **Black Friday: viernes 26 de noviembre.** Cyber Monday, lunes 29 de noviembre.
- **Día de las velitas: martes 7 de diciembre.**
- **Navidad: 24 y 25 de diciembre.**

## Cuándo empezar la publicidad de cada fecha

- **Entre 3 y 4 semanas antes** para fechas de regalos como el Día de la Madre, Amor y Amistad o Navidad. La gente no compra la primera vez que ve el anuncio: lo ve varias veces y decide días después.
- **Una o dos semanas antes, con la oferta clara,** para fechas de descuento como Black Friday.
- **Sin comprimir la campaña en pocos días.** En una repostería que manejamos, la misma inversión en menos días subió el costo por conversación. Lo contamos en [Fechas comerciales: misma campaña, resultados opuestos](/blog/misma-fecha-un-ano-despues-resultados-opuestos).

## Antes de prender la campaña

- **Varios anuncios, no uno.** Si la única pieza no conecta, se pierde la fecha completa.
- **El WhatsApp listo.** En fechas comerciales llegan más mensajes que nunca; responder tarde es regalarle la venta a la competencia.
- **La oferta definida desde antes.** Precio, envío, horarios y fecha límite para recibir el pedido a tiempo.
- **Mira qué hizo la competencia el año pasado.** Puedes revisarlo en la [biblioteca de anuncios de Meta](/blog/biblioteca-de-anuncios-meta-ver-anuncios-competencia).

## ¿Quieres llegar preparado a la próxima fecha?

Planeamos y manejamos la [publicidad en Facebook e Instagram](/servicios/meta-ads) de negocios en Colombia para fechas como estas: cuándo arrancar, con cuánto presupuesto, qué anuncios usar y cómo atender los mensajes que llegan por WhatsApp. Si tu próxima fecha fuerte es Navidad, San Valentín o el Día de la Madre, escríbenos con unas semanas de anticipación y la preparamos juntos.

Las fechas son las mismas para todos los negocios. La diferencia la hace quién empieza a prepararse primero.
    `,
    image: '/blog/fechas-comerciales-colombia.jpg',
    date: '2026-11-03',
    updated: '2026-12-10',
    category: 'estrategia',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'cuanto-cobra-agencia-marketing',
    slug: 'cuanto-cobra-agencia-marketing-digital-colombia',
    title: '¿Cuánto cobra una agencia de marketing digital en Colombia?',
    excerpt: 'Cómo cobran las agencias de marketing digital en Colombia: valor fijo o porcentaje de la pauta, cuánto invertir para empezar y señales de alerta antes de contratar.',
    content: `
# ¿Cuánto cobra una agencia de marketing digital en Colombia?

Es de las primeras preguntas que nos hacen, y la respuesta honesta es que depende de lo que necesita tu negocio. Lo que sí podemos explicarte es cómo se arma ese precio, para que compares cotizaciones con criterio y no solo por el número más bajo.

## Son dos costos distintos

Cuando contratas publicidad en Facebook e Instagram pagas dos cosas:

- **Lo que cobra la agencia:** el trabajo de investigar, armar la estrategia, crear o dirigir los anuncios, optimizar y reportar.
- **La pauta:** el dinero que se invierte en los anuncios y que recibe Meta, no la agencia.

Muchas cotizaciones parecen baratas porque solo muestran uno de los dos. Pregunta siempre por ambos.

## Las formas de cobro más comunes

- **Valor mensual fijo.** Pagas lo mismo cada mes por un alcance de trabajo definido. Es fácil de presupuestar.
- **Porcentaje del presupuesto de pauta.** La agencia cobra una parte de lo que inviertes en anuncios. Si la pauta crece, el cobro crece con ella.
- **Por proyecto.** Común en producción audiovisual o en campañas puntuales, como una fecha comercial.

En ROZ trabajamos con valor mensual fijo o con porcentaje de la pauta, y si tu negocio necesita otra forma de trabajo, nos adaptamos.

## Cuánto invertir en pauta para empezar

Para arrancar recomendamos un presupuesto mínimo de $600.000 COP en pauta. Con menos, la campaña no alcanza a juntar datos para optimizar.

Como referencia de lo que cuesta cada resultado, estos son costos reales de campañas que hemos manejado:

- **Conversación de WhatsApp:** entre $375 y casi $20.000 COP, según el sector. Lo explicamos en [qué es un buen costo por conversación](/blog/costo-por-conversacion-whatsapp).
- **Seguidor nuevo en Instagram:** entre $264 y $3.552 COP. Detalle en [cuánto cuesta un seguidor en Instagram](/blog/costo-por-seguidor-real).
- **Visita al perfil de Instagram:** alrededor de $143 COP.

## Qué hace que el precio cambie

- Cuántas campañas, productos o servicios se van a pautar.
- Si incluye creación de contenido: diseño, copies, grabación y edición de video.
- Si además de la pauta incluye el manejo de las redes sociales.
- Cada cuánto quieres reportes y reuniones.
- Si hay temporadas fuertes que exigen más trabajo, como Navidad o Día de la Madre.

## Qué debería incluir

- Investigación del cliente y de la competencia antes de lanzar.
- Varios anuncios y públicos corriendo al mismo tiempo, no uno solo.
- Optimización semana a semana.
- Reportes con costo por resultado, no solo alcance y "me gusta".
- Acceso a los datos de tu cuenta publicitaria, no solo a un resumen.

## Señales de alerta

- **Te prometen un número exacto de ventas.** Nadie controla el mercado. Lo contamos en [¿Una agencia puede garantizar resultados?](/blog/agencia-puede-garantizar-resultados).
- **No te dan acceso a tu cuenta publicitaria.** Los datos y el historial son de tu negocio.
- **Solo te reportan alcance e impresiones.** Lo que importa es cuánto te cuesta cada cliente potencial y qué pasa después.
- **El precio es tan bajo que no alcanza para optimizar.** Una campaña que nadie revisa cuesta más a largo plazo.

## Cómo pedir una cotización

Lleva claro qué vendes, a quién, cuánto vale para ti un cliente nuevo y qué has probado antes. Con eso cualquier agencia seria te puede dar una propuesta con escenarios reales, no una promesa. Si quieres la nuestra, escríbenos por WhatsApp.
    `,
    image: '/blog/cuanto-cobra-agencia-marketing.jpg',
    date: '2026-11-09',
    category: 'educativo',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'clientes-dejan-trabajar',
    slug: 'trabajar-con-una-agencia-de-publicidad-que-aporta-el-cliente',
    title: 'Trabajar con una agencia de publicidad: lo que sí necesitamos del cliente',
    excerpt: 'Casi todos nuestros clientes nos dejan trabajar. Lo que aportan no es el color del anuncio, sino el contexto del negocio: qué vende más, quién compra y qué ya probaron.',
    content: `
# Trabajar con una agencia de publicidad: lo que sí necesitamos del cliente

Casi todos nuestros clientes nos dejan trabajar.

Lo decimos porque hace un mes escribimos sobre los que no, en [¿Por qué todos creen que saben de marketing?](/blog/por-que-todos-creen-que-saben-de-marketing), y ese texto tuvo más de 43 mil impresiones en LinkedIn. Quedó la idea de que trabajar con clientes es una pelea constante. No lo es.

## Lo que hace la mayoría

Nos cuenta cómo funciona su negocio, qué vende más, quién le compra y qué ha probado antes. Después nos deja decidir el anuncio, el público y el presupuesto.

Ese contexto vale más que cualquier segmentación. Nosotros sabemos de publicidad en Facebook e Instagram, pero el que sabe del negocio es el dueño.

## Opinar no es el problema

El problema es cuando la opinión viene del gusto personal y no de lo que el dueño sabe de sus compradores.

- **"Ese color no me gusta"** no nos sirve: es gusto personal.
- **"Mis clientes siempre preguntan primero por el precio"** sí nos cambia la campaña: es contexto del negocio.

## Por qué parece que fueran todos

Los pocos clientes que quieren dictar cada anuncio hacen mucho ruido, y por eso parece que fueran la mayoría. En nuestra experiencia, la relación que funciona es la que divide bien el trabajo: el cliente aporta lo que sabe de su negocio y la agencia decide cómo convertirlo en campañas.

Si estás por contratar a alguien para manejar tu publicidad, la mejor forma de ayudarle es contarle todo lo que sabes de tus clientes, no diseñarle los anuncios.
    `,
    image: '/blog/clientes-dejan-trabajar.jpg',
    date: '2026-11-12',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'informe-mensajes-o-ventas',
    slug: 'informe-de-agencia-mensajes-o-ventas',
    title: 'Informe de tu agencia de marketing: ¿te reporta mensajes o ventas?',
    excerpt: '"Este mes llegaron 300 mensajes." Con ese dato solo no sabes si la campaña sirvió. Las tres preguntas que debe responder un informe de publicidad en Facebook e Instagram.',
    content: `
# Informe de tu agencia de marketing: ¿te reporta mensajes o ventas?

"Este mes llegaron 300 mensajes." Con ese dato solo, no sabes si la campaña sirvió.

Un informe lleno de alcance, clics y mensajes se ve bien, pero no responde lo que al dueño del negocio le importa: si la plata que puso volvió.

## Las tres preguntas de cada informe

Cada informe que entregamos responde tres preguntas:

- **Qué pasó:** los números, con contexto.
- **Por qué pasó:** qué anuncio funcionó, cuál no y qué cambió.
- **Qué vamos a hacer:** qué apagamos, qué probamos y qué dejamos quieto.

## Lo que la campaña no puede medir sola

Hay un dato que Meta no tiene: cuántos de esos mensajes terminaron en venta. Ese dato lo tiene el negocio.

Cuando el cliente nos lo comparte, podemos optimizar para ventas. Cuando no, optimizamos para mensajes, y un mensaje barato no siempre es un buen cliente. Lo explicamos con números en [cuánto cuesta una conversación de WhatsApp](/blog/costo-por-conversacion-whatsapp).

## La prueba de un buen informe

Si el informe no te dice qué se va a hacer distinto el próximo mes, es un pantallazo con logo.

¿Sabes cuántos de los mensajes que te llegan por publicidad terminan comprando? Si la respuesta es no, ese es el primer número que vale la pena empezar a contar.
    `,
    image: '/blog/informe-mensajes-o-ventas.jpg',
    date: '2026-11-17',
    category: 'educativo',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'festivos-colombia-2027',
    slug: 'festivos-colombia-2027',
    title: 'Festivos en Colombia 2027: los 19 festivos y los puentes',
    excerpt: 'Calendario 2027 de Colombia con festivos: las 19 fechas (incluido el nuevo festivo de la Virgen de Chiquinquirá), los 13 fines de semana largos y cómo afectan la publicidad de tu negocio.',
    content: `
# Festivos en Colombia 2027: los 19 festivos y los puentes

En 2027 Colombia tiene **19 festivos**, uno más que en 2026. El nuevo es el de la Virgen de Chiquinquirá, que se celebra por primera vez el lunes 12 de julio. Diez de los festivos se pasan a lunes y dejan fines de semana largos.

Aquí está el calendario completo y, al final, lo que significa para la publicidad de un negocio.

## Enero a junio

- **Viernes 1 de enero:** Año Nuevo.
- **Lunes 11 de enero:** Reyes Magos.
- **Lunes 22 de marzo:** San José.
- **Jueves 25 de marzo:** Jueves Santo.
- **Viernes 26 de marzo:** Viernes Santo.
- **Sábado 1 de mayo:** Día del Trabajo.
- **Lunes 10 de mayo:** Ascensión del Señor.
- **Lunes 31 de mayo:** Corpus Christi.
- **Lunes 7 de junio:** Sagrado Corazón.

## Julio a diciembre

- **Lunes 5 de julio:** San Pedro y San Pablo.
- **Lunes 12 de julio:** Virgen de Chiquinquirá (festivo nuevo).
- **Martes 20 de julio:** Día de la Independencia.
- **Sábado 7 de agosto:** Batalla de Boyacá.
- **Lunes 16 de agosto:** Asunción de la Virgen.
- **Lunes 18 de octubre:** Día de la Raza.
- **Lunes 1 de noviembre:** Todos los Santos.
- **Lunes 15 de noviembre:** Independencia de Cartagena.
- **Miércoles 8 de diciembre:** Inmaculada Concepción.
- **Sábado 25 de diciembre:** Navidad.

Tres festivos caen en sábado (1 de mayo, 7 de agosto y 25 de diciembre), así que no dejan día libre extra.

## Los puentes de 2027

- 1 al 3 de enero
- 9 al 11 de enero
- 20 al 22 de marzo
- 25 al 28 de marzo (Semana Santa, el más largo)
- 8 al 10 de mayo
- 29 al 31 de mayo
- 5 al 7 de junio
- 3 al 5 de julio
- 10 al 12 de julio
- 14 al 16 de agosto
- 16 al 18 de octubre
- 30 de octubre al 1 de noviembre
- 13 al 15 de noviembre

Julio tiene dos puentes seguidos (3 al 5 y 10 al 12) y luego el martes 20. Para muchos negocios va a ser un mes de semanas cortas.

## Qué significa para la publicidad de tu negocio

Un puente no le pega igual a todos. En nuestras campañas lo revisamos así:

- **Turismo, restaurantes y entretenimiento:** el puente es temporada. La publicidad tiene que estar corriendo desde antes del viernes, porque la gente decide el plan durante la semana.
- **Servicios, clínicas y negocios B2B:** el lunes festivo casi nadie agenda ni responde. Si tu campaña busca citas o reuniones, ese día rinde menos y conviene no forzarla.
- **Comercio y domicilios:** depende del producto. Lo que se usa en casa o en el paseo puede vender más; lo demás suele bajar.
- **El WhatsApp:** si la campaña sigue corriendo en el puente, alguien tiene que responder. Un mensaje que llega el sábado y se contesta el martes casi siempre es una venta perdida.

Los festivos se cruzan con las fechas comerciales del año. Las tienes todas en nuestro [calendario de fechas comerciales en Colombia 2027](/blog/fechas-comerciales-colombia-2026-2027).

Si quieres que planeemos tu [publicidad en Facebook e Instagram](/servicios/meta-ads) alrededor de estas fechas, escríbenos y lo armamos con tiempo.
    `,
    image: '/blog/festivos-colombia-2027.jpg',
    date: '2026-12-10',
    category: 'educativo',
    readTime: 4,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'cpm-comparacion',
    slug: 'costo-por-mil-impresiones-cpm-meta-ads',
    title: 'Costo por mil impresiones (CPM) en Meta Ads: de $5.500 a $19.000',
    excerpt: 'Qué es el costo por mil impresiones o CPM, cómo se calcula y por qué mostrar un anuncio mil veces en Facebook e Instagram cuesta el triple en un negocio que en otro. Con datos reales de Colombia.',
    content: `
# Costo por mil impresiones (CPM) en Meta Ads: de $5.500 a $19.000

Mostrar un anuncio mil veces nos cuesta $5.500 COP en una cuenta y $19.000 COP en otra. Las dos las manejamos nosotros, y los números son de los mismos 12 días.

La primera es un negocio de mascotas. La segunda, un consultorio de medicina estética.

## Qué es el costo por mil impresiones (CPM)

El CPM es lo que pagas por mostrar tu anuncio mil veces en Facebook o Instagram. No mide clics, mensajes ni ventas: solo cuánto cuesta aparecer.

Se calcula así: **inversión dividida entre impresiones, multiplicada por mil**. Si inviertes $100.000 y tu anuncio se muestra 20.000 veces, tu CPM es de $5.000.

## Por qué cuesta el triple en un negocio que en otro

Ninguna de las dos campañas está mal hecha. Cambia a quién le quieres hablar: hay públicos por los que compiten muchos anunciantes, y Meta cobra más por aparecerles.

## Un CPM alto no es mala noticia por sí solo

En la cuenta cara la gente hace más clic en el anuncio: **4,7% contra 2,6%** en la barata. Pagar más por aparecer puede salir bien si quien ve el anuncio de verdad está interesado.

Por eso el CPM nunca se mira solo. Lo que importa es lo que pasa después: cuánto cuesta [una conversación de WhatsApp](/blog/costo-por-conversacion-whatsapp) y cuántas terminan en venta. Ya lo habíamos visto comparando campañas: [el costo del alcance no es el costo de la venta](/blog/el-costo-de-alcance-no-es-el-costo-de-venta).

## Contra qué número comparar tus campañas

- **Contra el negocio de al lado, no.** Otro público, otra competencia, otro costo.
- **Contra el video de YouTube, tampoco.** Otro país, otro sector, otro momento.
- **Contra tu propia cuenta el mes pasado, sí.** Es la comparación que te dice si mejoraste.

¿Contra qué número comparas tus campañas hoy?
    `,
    image: '/blog/costo-por-mil-impresiones.jpg',
    date: '2026-11-19',
    category: 'educativo',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'pausar-pauta-enero',
    slug: 'publicidad-en-enero-pausar-o-bajar-presupuesto',
    title: 'Publicidad en enero: ¿pausar los anuncios o bajar el presupuesto?',
    excerpt: 'Llega enero, las ventas bajan y lo primero que se quiere recortar es la publicidad. Por qué apagarla suele costar más de lo que ahorra, qué hacer en su lugar y cuándo sí tiene sentido pausar.',
    content: `
# Publicidad en enero: ¿pausar los anuncios o bajar el presupuesto?

Pasa cada año: llega enero, las ventas bajan y aparece el mensaje "pausemos los anuncios este mes".

Lo entendemos. Cuando entra menos plata, uno busca qué gasto recortar, y la publicidad es lo primero que se ve.

## Por qué es lo último que apagaríamos

La publicidad es lo que le trae las ventas al negocio. Si la apagas, te ahorras la inversión del mes, pero lo normal es que dejes de vender mucho más de lo que ahorraste.

Ahorras poco y pierdes bastante.

## Qué hacer si hay que recortar

Preferimos **bajar el presupuesto y dejar prendido lo que mejor venía funcionando**, antes que parar todo. Así el negocio sigue recibiendo mensajes mientras pasa el mes flojo.

Para saber qué dejar prendido hay que mirar qué anuncio trajo clientes, no solo cuál trajo mensajes baratos. Si no tienes ese dato, empieza por [saber cuántas ventas vienen de tus anuncios](/blog/atribucion-de-ventas-y-base-de-datos-whatsapp).

## Cuándo sí tiene sentido pausar

- **El negocio no da abasto** con los pedidos que ya tiene.
- **No hay nadie que atienda.** Nos pasó con una clienta y lo contamos en [cuándo pausar una campaña de Meta Ads](/blog/cuando-pausar-una-campana-de-meta-ads).
- **De verdad no hay plata** para sostener nada.

Fuera de eso, enero también es buen momento para planear el año: aquí están las [fechas comerciales de Colombia en 2027](/blog/fechas-comerciales-colombia-2026-2027).

¿Tú qué haces en enero: pausas, bajas el presupuesto o sigues igual?
    `,
    image: '/blog/publicidad-en-enero.jpg',
    date: '2026-12-15',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'cinco-productos-navidad',
    slug: 'que-vender-en-navidad-campana-reposteria',
    title: 'Qué vender en Navidad: probamos 5 productos y uno trajo 2 de cada 3 mensajes',
    excerpt: 'Datos reales de la campaña de Navidad de una repostería: 5 productos anunciados, 93 conversaciones por WhatsApp a unos $1.100 COP cada una, y 60 llegaron por un solo producto.',
    content: `
# Qué vender en Navidad: probamos 5 productos y uno trajo 2 de cada 3 mensajes

Montamos 5 productos en la campaña de Navidad de una repostería de Pereira. Uno solo trajo 2 de cada 3 mensajes.

## Los números, del 10 al 15 de diciembre

- **93 conversaciones** por WhatsApp.
- Unos **$1.100 COP** por conversación.
- **60 de esas 93** llegaron por la casita de galletas.

Los otros cuatro también trajeron mensajes, pero ninguno pasó de 13: alfajores 13, torta de buñuelo 9, caja de bites 6 y caja surtida 3. Las 2 restantes llegaron por un carrusel con varios productos.

## Por qué no apostarle todo a un solo producto

En temporada no nos gusta poner toda la inversión en un producto desde el primer día. Preferimos arrancar con varios y dejar que la gente elija con sus mensajes.

Si hubiéramos escogido uno solo a ojo, y no era la casita de galletas, la campaña habría arrancado sin el producto que más pedía la gente.

## Cómo saber qué vender en Navidad en tu negocio

1. Escoge varios productos que puedas entregar bien en temporada.
2. Haz un anuncio para cada uno, no uno solo con todo.
3. Déjalos correr unos días y cuenta cuántos mensajes trae cada uno.
4. Revisa cuáles de esos mensajes terminan en pedido antes de mover el presupuesto.

Que un producto traiga pocos mensajes no obliga a apagarlo de una: aquí explicamos [por qué a veces los dejamos encendidos](/blog/no-apagues-anuncios-que-no-venden). Y si quieres llegar con tiempo a la próxima temporada, estas son las [fechas comerciales de 2027](/blog/fechas-comerciales-colombia-2026-2027).

Lo que uno cree que se va a vender y lo que la gente pide por WhatsApp no siempre es lo mismo. ¿En tu negocio cuál producto te sorprendió en diciembre?
    `,
    image: '/blog/que-vender-en-navidad.jpg',
    date: '2026-12-17',
    category: 'casos',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
  {
    id: 'pausar-campana-clienta',
    slug: 'cuando-pausar-una-campana-de-meta-ads',
    title: 'Cuándo pausar una campaña de Meta Ads y cómo hacerlo',
    excerpt: 'Pausamos las campañas de una clienta y fue la decisión correcta. Cuándo conviene pausar una campaña en Facebook e Instagram, cómo se hace y qué revisar antes de volver a prenderla.',
    content: `
# Cuándo pausar una campaña de Meta Ads y cómo hacerlo

Hace poco pausamos las campañas de una clienta, y fue la decisión correcta.

Es odontóloga y se iba de viaje una semana. En esos días no podía dar citas ni responder el WhatsApp.

Si dejábamos la pauta prendida, la gente iba a seguir escribiendo. Pero nadie le iba a contestar ni a agendar. Esa inversión se perdía.

## Cuándo conviene pausar una campaña

Hay negocios que invierten bastante, reciben muchos mensajes y aun así pierden la plata de la pauta. Casi siempre es por una de estas razones:

- **No tienen stock** de lo que anuncian.
- **No tienen agenda** para recibir más citas.
- **No alcanzan a responder** a quienes escriben.

Una campaña puede traer resultados y el negocio no estar listo para recibirlos. En esos casos, pausar unos días cuida la inversión.

Pausar porque es un mes flojo es otra cosa. Ahí solemos recomendar bajar el presupuesto, como contamos en [publicidad en enero: pausar o bajar el presupuesto](/blog/publicidad-en-enero-pausar-o-bajar-presupuesto).

## Cómo pausar una campaña en Meta

1. Entra al Administrador de anuncios.
2. Busca la campaña en la pestaña Campañas.
3. Apaga el interruptor que aparece junto al nombre.

La campaña queda guardada con su configuración y puedes volver a prenderla con el mismo interruptor. Si la pausa es de varios días, al regresar puede necesitar un tiempo para volver a estabilizarse, así que no la juzgues por el primer día.

## Antes de volver a prenderla

- Que alguien pueda responder el WhatsApp desde el primer mensaje.
- Que haya agenda o inventario para lo que anuncias.
- Que la oferta y los precios del anuncio sigan vigentes.

Nuestro trabajo no es solo prender campañas, subir presupuesto o apagar anuncios. También es mirar el negocio.

Si mañana te llegan el doble de mensajes, ¿tienes cómo atenderlos?
    `,
    image: '/blog/pausar-campana-meta-ads.jpg',
    date: '2026-12-22',
    category: 'estrategia',
    readTime: 3,
    author: 'Nikolas Garcia - ROZ Social Media',
  },
]

// Más recientes primero, sin importar el orden en que se agregaron arriba
export const blogPosts: BlogPost[] = [...posts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
)
