import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, MapPin, Star } from "lucide-react";
import HomeHeroSlideshow from "@/components/sections/HomeHeroSlideshow";
import HomeReviewsGallery from "@/components/sections/HomeReviewsGallery";
import { resolveReviewImage } from "@/lib/review-images";
import { GOOGLE_REVIEWS, reviews } from "@/lib/reviews";
import { resolveCategoryImage } from "@/lib/signage/data";

const COPY = {
  en: {
    heading: "Custom signs & print that get your business noticed.",
    intro: "From banners and yard signs to business printing and displays, Pixel & Panel helps businesses stand out. Serving Houston and Southeast Texas, with nationwide shipping on eligible products.",
    shop: "Shop Signs & Print", quote: "Get a Quote", digital: "Websites & Google",
    paths: { shop: "/signage", quote: "/quote-request", digital: "/digital", pricing: "/pricing", check: "/free-visibility-check", shipping: "/shipping-policy" },
    reviews: "See customer reviews and project samples",
    googleReviews: "Read customer reviews on Google",
    featured: "Explore signs, print & displays", all: "Browse the full catalog",
    reviewProjects: [
      ["retresia-hughes", "Custom event tent", "Black and purple Hazed by Huez canopy tent and branded table cover"],
      ["mohammed-anwar", "Business cards", "Blue and white RE/MAX business cards designed for Mohammed Anwar"],
      ["viviana-alvarado", "Retractable banner", "Front and back of the Aquavita Systems retractable banner", "center", "contain"],
      ["jafeth-velasquez", "Window graphics", "JC Repair Pro logo and service lettering installed on a storefront window", "center"],
      ["jennifer-roebuck", "Vehicle decal", "Custom memorial decal applied to the rear window of a black pickup truck"],
      ["sarah-warren", "Feather flag sample", "Sample yellow feather flag next to a food truck"],
      ["rolando-gonzalez", "Yard sign sample", "Sample blue and red yard sign on a lawn", "center"],
      ["murad-rahman", "Portfolio website", "Homepage of Hasibur Rahman Murad’s portfolio website", "center"],
      ["fateha-afrin", "Business card sample", "Sample cream business cards with copper lettering", "center"],
    ],
    online: "Help customers find you online", onlineText: "Get a website that makes it easy to call or request a quote, and help nearby customers find your business on Google.",
    pricing: "Compare website packages", check: "Get a free visibility check",
    order: "From first idea to finished order",
    steps: [
      ["Tell us what you need", "Choose a product or share your project, quantity, and deadline."],
      ["Review your quote", "We confirm your options, artwork needs, price, and delivery details."],
      ["Approve your proof", "Review the design before we move your order into production."],
    ],
    area: "Houston & Southeast Texas", areaText: "Serving Houston, Beaumont, Port Arthur, and Nederland. Eligible signs and print can ship nationwide.",
    shipping: "See shipping and delivery options", faq: "Questions before you order",
    final: "What are you working on?", finalText: "Tell us what you need and when you need it. We’ll help you choose the right product and confirm your quote.",
  },
  es: {
    heading: "Letreros e impresos personalizados para destacar tu negocio.",
    intro: "Desde banners y letreros para jardín hasta impresos y exhibidores, Pixel & Panel ayuda a tu negocio a destacar. Atendemos Houston y el sureste de Texas, con envío nacional en productos elegibles.",
    shop: "Ver letreros e impresos", quote: "Pedir cotización", digital: "Sitios web y Google",
    paths: { shop: "/es/letreros", quote: "/es/solicitar-cotizacion", digital: "/es/servicios-digitales", pricing: "/es/precios", check: "/es/chequeo-gratis-de-visibilidad", shipping: "/es/politica-de-envio" },
    reviews: "Ver reseñas y ejemplos de proyectos",
    googleReviews: "Lee las reseñas de clientes en Google",
    featured: "Explora letreros, impresos y exhibidores", all: "Ver el catálogo completo",
    reviewProjects: [
      ["viviana-alvarado", "Banner retráctil", "Frente y reverso del banner retráctil de Aquavita Systems", "center", "contain"],
      ["retresia-hughes", "Carpa personalizada", "Carpa negra y morada de Hazed by Huez con mantel de la marca"],
      ["mohammed-anwar", "Tarjetas de presentación", "Tarjetas de presentación azules y blancas de RE/MAX para Mohammed Anwar"],
      ["jafeth-velasquez", "Gráficos para vitrinas", "Logotipo de JC Repair Pro y lista de servicios instalados en la vitrina del local", "center"],
      ["jennifer-roebuck", "Vinilo para vehículos", "Vinilo conmemorativo personalizado en la ventana trasera de una camioneta negra"],
      ["sarah-warren", "Ejemplo de bandera pluma", "Ejemplo de bandera pluma amarilla junto a un camión de comida"],
      ["rolando-gonzalez", "Ejemplo de letrero para jardín", "Letrero azul y rojo de muestra colocado en el césped", "center"],
      ["murad-rahman", "Portafolio web", "Página de inicio del portafolio web de Hasibur Rahman Murad", "center"],
      ["fateha-afrin", "Ejemplo de tarjeta de presentación", "Tarjetas de presentación de muestra en color crema con letras color cobre", "center"],
    ],
    online: "Ayuda a tus clientes a encontrarte en internet", onlineText: "Crea un sitio web donde tus clientes puedan llamar o pedir una cotización, y facilita que te encuentren en Google.",
    pricing: "Comparar paquetes web", check: "Pedir un chequeo gratis",
    order: "De la idea al pedido terminado",
    steps: [
      ["Cuéntanos qué necesitas", "Elige un producto o comparte tu proyecto, la cantidad y la fecha en que lo necesitas."],
      ["Revisa tu cotización", "Confirmamos las opciones, el arte, el precio y los detalles de entrega."],
      ["Aprueba tu diseño", "Revisa la prueba de diseño antes de que iniciemos la producción."],
    ],
    area: "Houston y el sureste de Texas", areaText: "Atendemos Houston, Beaumont, Port Arthur y Nederland. Los letreros e impresos elegibles se envían a todo el país.",
    shipping: "Ver opciones de envío y entrega", faq: "Preguntas antes de hacer un pedido",
    final: "¿Qué proyecto tienes en mente?", finalText: "Cuéntanos qué necesitas y para cuándo. Te ayudaremos a elegir y confirmaremos tu cotización.",
  },
};

const HOME_REVIEW_EXCERPTS = {
  "retresia-hughes": "They designed and completed my Hazed by Huez custom tent in just a few days, and the finished product exceeded every expectation I had.",
  "mohammed-anwar": "They listened closely to my branding requirements and delivered multiple unique concepts for my business card. Their attention to detail, typography, and color theory is excellent.",
};

const HOME_REVIEW_SAMPLE_IMAGES = {
  "rolando-gonzalez": "/images/portfolio/yard-sign-qr-campaign-concept.webp",
  "fateha-afrin": "/images/signage/business-cards/business-cards-beaumont-tx.webp",
};

const PRODUCTS = [
  ["rigid-and-metal-signs", "coroplast-yard-signs", "Yard Signs", "Letreros para jardín", "letreros-para-jardin"],
  ["banners", "13oz-vinyl-banner", "Vinyl Banners", "Banners de vinilo", "banners-de-vinilo"],
  ["banner-stands", "standard-retractable", "Retractable Banners", "Banners retráctiles", "banners-retractiles"],
  ["flags", "econo-feather-flag", "Feather Flags & Kits", "Banderas y kits", "bandera-pluma-econo"],
  ["business-cards", null, "Business Cards", "Tarjetas de presentación", "tarjetas-de-presentacion"],
  ["seg-displays", null, "SEG Fabric Displays", "Exhibidores de tela SEG", null],
];

const HERO_CATEGORIES = [
  ["banners", "vinyl banners in several formats", "banners de vinilo en varios formatos"],
  ["banner-stands", "retractable banner stands and backdrops", "exhibidores retráctiles y fondos impresos"],
  ["rigid-and-metal-signs", "rigid yard signs, metal panels, and acrylic signs", "letreros rígidos para jardín y paneles de metal y acrílico"],
  ["vinyl-decals-and-window-graphics", "vinyl decals and branded window graphics", "calcomanías de vinilo y gráficos para ventanas"],
  ["real-estate-signs", "real estate and open house signs", "letreros inmobiliarios y de jornadas de puertas abiertas"],
  ["flags", "printed feather flags and rectangular flags", "banderas pluma y rectangulares impresas"],
  ["dimensional-letters", "channel letters with different lighting and construction", "letras de canal con distintas construcciones e iluminación"],
  ["sidewalk-a-frame-signs", "portable sidewalk A-frame signs", "letreros portátiles tipo A para acera"],
  ["trade-show-displays", "printed trade show display walls", "paredes gráficas para exhibiciones y ferias"],
  ["event-tents", "a branded canopy tent for outdoor events", "una carpa personalizada para eventos al aire libre"],
  ["table-covers-and-throws", "branded fitted and draped table covers", "manteles personalizados ajustados y de caída libre"],
  ["seg-displays", "silicone-edge fabric graphics in display frames", "gráficos de tela con borde de silicona en marcos"],
  ["business-cards", "stacks, folded designs, and individual business cards", "tarjetas de presentación en pilas, plegadas e individuales"],
  ["flyers-brochures-and-booklets", "printed flyers, folded brochures, and booklets", "volantes impresos, folletos plegados y cuadernillos"],
  ["canvas-and-poster-prints", "framed canvas prints and illustrated posters", "lienzos enmarcados y carteles ilustrados"],
  ["dtf-transfers", "direct-to-film transfers shown on apparel and accessories", "transferencias DTF en prendas y accesorios"],
  ["labels-stickers-and-packaging", "custom labels, stickers, and printed packaging", "etiquetas, calcomanías y empaques personalizados"],
  ["magnets-and-clings", "vehicle magnets and branded window clings", "imanes para vehículos y adhesivos removibles para ventanas"],
];

const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-center text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0369A1]";
const primary = action + " bg-[#0369A1] text-white hover:bg-sky-900";
const textLink = "inline-flex min-h-11 items-center gap-2 font-bold text-[#0369A1] hover:underline";
const shell = "mx-auto max-w-[86rem] px-5 sm:px-8 lg:px-12";
const heroAction = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-center text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function HomeSections({ faqs, categories, locale = "en" }) {
  const copy = COPY[locale];
  const spanish = locale === "es";
  const homeReviews = copy.reviewProjects.flatMap(([slug, project, imageAlt, imagePosition = "top", imageFit = "cover"]) => {
    const review = reviews.find((entry) => entry.slug === slug);
    if (!review) return [];
    const image = HOME_REVIEW_SAMPLE_IMAGES[slug] || resolveReviewImage(slug);
    if (!image) return [];
    const excerpt = HOME_REVIEW_EXCERPTS[slug] || review.excerpt;
    return [{
      slug,
      project,
      image,
      imageAlt,
      imagePosition,
      imageFit,
      name: review.name,
      language: review.language || "en",
      text: excerpt || review.quote,
      isExcerpt: Boolean(excerpt),
    }];
  });
  const hasHomeReviews = homeReviews.length > 0;
  const heroSlides = HERO_CATEGORIES.flatMap(([slug, en, es]) => {
    const image = resolveCategoryImage(slug);
    if (!image) return [];
    return [{ image, alt: spanish ? `Ejemplos de ${es}` : `Examples of ${en}` }];
  });
  const featured = PRODUCTS.map(([categoryId, productId, en, es, esSlug]) => {
    const category = categories.find((entry) => entry.slug === categoryId);
    if (!category) return null;
    const product = category.products.find((entry) => entry.slug === productId);
    return {
      id: categoryId,
      title: spanish ? es : en,
      image: product?.image || category.image || category.products.find((entry) => entry.image)?.image,
      href: spanish ? (esSlug ? copy.paths.shop + "/" + esSlug : copy.paths.shop)
        : copy.paths.shop + "/" + categoryId + (product ? "/" + product.slug : ""),
    };
  }).filter(Boolean);

  return (
    <>
      <section className="bg-linear-to-br from-brand-navy via-brand-deep via-75% to-brand-sky pb-9 pt-30 text-white lg:pb-12 lg:pt-28">
        <div className={shell + " grid items-center gap-7 md:grid-cols-[1fr_0.94fr] lg:gap-14"}>
          <div className="min-w-0 md:py-6">
            <h1 className="pnp-home-hero-title font-extrabold tracking-[-0.055em] text-white">{copy.heading}</h1>
            <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-white lg:mt-6 lg:text-lg">{copy.intro}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 lg:mt-7">
              <Link className={heroAction + " bg-brand-amber text-brand-dark hover:bg-amber-300"} href={copy.paths.shop}>{copy.shop} <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link className={heroAction + " border border-white/60 bg-brand-navy/45 text-white hover:border-white"} href={copy.paths.quote}>{copy.quote}</Link>
            </div>
            <Link className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href={copy.paths.digital}>{copy.digital} <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <HomeHeroSlideshow slides={heroSlides} locale={locale} />
        </div>
      </section>

      <div className="border-y border-stone-200 bg-white">
        <div className={shell}>
          <a className={textLink + " py-3 text-sm"} href={hasHomeReviews ? "#google-reviews" : GOOGLE_REVIEWS.profileUrl}>
            <Star size={17} fill="#F59E0B" stroke="#8A4B07" aria-hidden="true" />
            {hasHomeReviews ? copy.reviews : copy.googleReviews} <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      {featured.length > 0 && <section className={shell + " py-13 lg:py-20"} aria-labelledby="home-featured">
        <div className="flex flex-wrap items-end justify-between gap-x-5">
          <h2 id="home-featured">{copy.featured}</h2>
          <Link className={textLink + " text-sm"} href={copy.paths.shop}>{copy.all} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5">
          {featured.map((item) => (
            <Link key={item.id} href={item.href} prefetch={false} className="group overflow-hidden rounded-xl border border-stone-200 bg-white hover:border-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]">
              {item.image && <div className="relative aspect-[4/3] bg-[#FAF8F4]"><Image src={item.image} alt="" fill sizes="(max-width: 639px) 48vw, (max-width: 1360px) 32vw, 390px" className="object-contain" /></div>}
              <span className="flex min-h-12 items-center justify-between gap-1 px-3 py-2 text-sm font-bold text-[#1C1917] group-hover:text-[#0369A1] sm:px-5 sm:text-base">
                {item.title} <ArrowRight size={15} className="shrink-0" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>}

      <section className="bg-sky-50" aria-labelledby="home-digital">
        <div className={shell + " grid gap-5 py-12 md:grid-cols-2 md:items-center lg:gap-10"}>
          <div>
            <p className="mb-2 text-sm font-bold text-[#0369A1]">{copy.digital}</p>
            <h2 id="home-digital">{copy.online}</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-stone-700">{copy.onlineText}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <Link className={primary} href={copy.paths.pricing + "#website-pricing"}>{copy.pricing}</Link>
            <Link className={textLink + " text-sm"} href={copy.paths.check}>{copy.check} <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={shell + " py-13 lg:py-20"} aria-labelledby="home-order">
        <h2 id="home-order">{copy.order}</h2>
        <ol className="mt-6 grid list-decimal gap-6 pl-6 marker:font-bold marker:text-[#0369A1] md:grid-cols-3 md:gap-10">
          {copy.steps.map(([title, text]) => <li key={title} className="pl-1"><h3 className="text-lg">{title}</h3><p className="mt-2 text-sm leading-6 text-stone-700">{text}</p></li>)}
        </ol>
      </section>

      <section className="border-y border-stone-200 bg-[#FAF8F4]" aria-labelledby="home-area">
        <div className={shell + " py-9 md:flex md:items-center md:justify-between md:gap-5"}>
          <div>
            <h2 id="home-area" className="flex items-center gap-2 text-2xl"><MapPin className="shrink-0 text-[#0369A1]" aria-hidden="true" />{copy.area}</h2>
            <p className="mt-2 text-stone-700">{copy.areaText}</p>
            <div className="mt-1 flex flex-wrap gap-x-4">
              {[["Houston", spanish ? "/es/houston" : "/houston"], ...["Beaumont", "Port Arthur", "Nederland"].map((city) => [city, (spanish ? "/es/area-de-servicio/" : "/service-area/") + city.toLowerCase().replace(" ", "-") + "-tx"])].map(([name, href]) => <Link className={textLink + " text-sm"} key={href} href={href}>{name}</Link>)}
            </div>
          </div>
          <Link className={textLink + " shrink-0 text-sm"} href={copy.paths.shipping}>{copy.shipping} <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className={shell + " py-13 lg:py-18"} aria-labelledby="home-faq">
        <h2 id="home-faq">{copy.faq}</h2>
        <div className="mt-5 max-w-4xl divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map(({ question, answer }) => <details key={question} className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 font-bold text-[#1C1917]">{question}<ChevronDown className="shrink-0 text-[#0369A1] group-open:rotate-180" size={19} aria-hidden="true" /></summary>
            <p className="pb-4 leading-relaxed text-stone-700">{answer}</p>
          </details>)}
        </div>
      </section>

      {hasHomeReviews && <div className="border-t border-brand-line bg-brand-cream">
        <HomeReviewsGallery className={shell + " py-12 lg:py-18"} reviews={homeReviews} locale={locale} />
      </div>}

      <section className="bg-[#1C1917] py-12 text-white lg:py-16" aria-labelledby="home-quote">
        <div className={shell + " sm:flex sm:items-center sm:justify-between sm:gap-6"}>
          <div><h2 id="home-quote" className="text-white">{copy.final}</h2><p className="mt-3 max-w-2xl leading-relaxed text-stone-200">{copy.finalText}</p></div>
          <Link className={action + " mt-5 shrink-0 bg-[#F59E0B] text-[#1C1917] hover:bg-amber-300 sm:mt-0"} href={copy.paths.quote}>{copy.quote} <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
