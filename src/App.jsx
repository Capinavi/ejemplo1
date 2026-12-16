import { useMemo, useState } from 'react'
import {
  ArrowRight, BookOpen, Check, Flower2, Heart, Leaf, Menu, Search,
  ShieldCheck, ShoppingBag, ShoppingCart, Sparkles, Truck, Users, X,
  Instagram, Facebook, Youtube, MessageCircle, Bookmark,
  Star, Eye, Landmark, Sprout,
} from 'lucide-react'

const flowerCategories = [
  {
    title: 'Clásicos\nbuqués',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=85',
    alt: 'Ramo clásico de flores rosadas y blancas',
  },
  {
    title: 'Composiciones\nartesanales',
    image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=700&q=85',
    alt: 'Ramo de flores amarillas',
  },
  {
    title: 'Flores para\ncelebrar',
    image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=700&q=85',
    alt: 'Arreglo floral blanco',
  },
  {
    title: 'Flores en\nmaceta',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=700&q=85',
    alt: 'Arreglo de flores en recipiente',
  },
]

const plans = [
  {
    name: 'Kickoff Plan',
    price: 19,
    yearly: 190,
    description: 'Para comenzar con hábitos sostenibles y avanzar paso a paso.',
    features: ['Panel de sostenibilidad básico', 'Herramientas para tus proyectos', 'Analítica EcoData Lite', 'Soporte por correo', 'Recursos educativos'],
    icon: Sprout,
  },
  {
    name: 'Growth Strategy',
    price: 49,
    yearly: 490,
    description: 'Para equipos que quieren crecer con una estrategia consciente.',
    features: ['Panel avanzado de sostenibilidad', 'Herramientas de gestión de proyectos', 'Analítica EcoData Pro', 'Soporte prioritario', 'Talleres y prácticas sostenibles'],
    icon: Sparkles,
    featured: true,
  },
  {
    name: 'Impact Leader',
    price: 99,
    yearly: 990,
    description: 'Para organizaciones listas para generar un impacto mayor.',
    features: ['Analítica integral de sostenibilidad', 'Colaboración para equipos', 'Analítica EcoData Premium', 'Responsable de cuenta dedicado', 'Sesiones de formación'],
    icon: Landmark,
  },
]

const bookCategories = [
  { name: 'Ficción', subtitle: 'Historias para vivir', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=85', icon: BookOpen },
  { name: 'No ficción', subtitle: 'Ideas y conocimiento', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=85', icon: Bookmark },
  { name: 'Desarrollo personal', subtitle: 'Tu mejor versión', image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=500&q=85', icon: Sprout },
  { name: 'Romance', subtitle: 'Historias que enamoran', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=500&q=85', icon: Heart },
  { name: 'Infantil', subtitle: 'Pequeños lectores', image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=500&q=85', icon: Eye },
  { name: 'Clásicos', subtitle: 'Lecturas eternas', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=85', icon: Landmark },
]

const books = [
  { title: 'It Ends With Us', author: 'Colleen Hoover', price: '13.50', isbn: '9781501110368', rating: '4.8', reviews: '2.4k' },
  { title: 'The Midnight Library', author: 'Matt Haig', price: '14.90', isbn: '9780525559474', rating: '4.7', reviews: '1.8k' },
  { title: 'Atomic Habits', author: 'James Clear', price: '16.00', isbn: '9780735211292', rating: '4.9', reviews: '3.1k' },
  { title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', price: '15.90', isbn: '9781501161933', rating: '4.8', reviews: '2.7k' },
  { title: 'The Four Winds', author: 'Kristin Hannah', price: '14.40', isbn: '9781250178602', rating: '4.6', reviews: '980' },
  { title: 'The Alchemist', author: 'Paulo Coelho', price: '11.90', isbn: '9780062315007', rating: '4.8', reviews: '4.2k' },
]

function BrandMark({ book = false }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative grid h-10 w-10 place-items-center text-olive">
        {book ? <BookOpen size={31} strokeWidth={1.35} /> : <Flower2 size={34} strokeWidth={1.15} />}
      </div>
      <div className="leading-none">
        <div className="font-serif text-[25px] font-semibold tracking-tight text-[#263329]">{book ? 'Page & Pine' : 'Bloom&Co'}</div>
        <div className="mt-1 text-[7px] font-semibold uppercase tracking-[.18em] text-[#77806c]">{book ? 'BOOKSHOP · STORIES FOR EVERYONE' : 'FLORES · MOMENTOS · AMOR'}</div>
      </div>
    </div>
  )
}

function Header({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="relative z-30 bg-[#fbfaf6]">
      <div className="container-site flex h-[76px] items-center justify-between">
        <a href="#inicio" aria-label="Bloom and Co, inicio"><BrandMark /></a>
        <nav className="hidden items-center gap-9 text-[11px] font-medium text-[#494c42] md:flex">
          <a className="transition hover:text-olive" href="#flores">Catálogo</a>
          <a className="transition hover:text-olive" href="#planes">Planes</a>
          <a className="transition hover:text-olive" href="#libros">Biblioteca</a>
          <a className="transition hover:text-olive" href="#contacto">Contacto</a>
        </nav>
        <div className="flex items-center gap-3.5 text-[#3a4338]">
          <button className="hidden rounded-full p-2 transition hover:bg-[#eeeee5] sm:block" aria-label="Buscar"><Search size={17} strokeWidth={1.6} /></button>
          <button className="hidden rounded-full p-2 transition hover:bg-[#eeeee5] sm:block" aria-label="Favoritos"><Heart size={17} strokeWidth={1.6} /></button>
          <button className="relative rounded-full p-2 transition hover:bg-[#eeeee5]" aria-label="Carrito">
            <ShoppingCart size={18} strokeWidth={1.6} />
            <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-olive px-1 text-[9px] text-white">{cartCount}</span>
          </button>
          <a href="#flores" className="hidden rounded-full bg-[#7b8955] px-5 py-2.5 text-[10px] font-semibold text-white shadow-sm transition hover:bg-[#657344] sm:inline-flex">Explorar colección</a>
          <button className="ml-1 rounded-full p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
      {menuOpen && <nav className="absolute left-0 right-0 top-full flex flex-col gap-4 border-t border-[#e8e6dc] bg-[#fbfaf6] px-6 py-5 text-sm shadow-lg md:hidden"><a onClick={() => setMenuOpen(false)} href="#flores">Catálogo</a><a onClick={() => setMenuOpen(false)} href="#planes">Planes</a><a onClick={() => setMenuOpen(false)} href="#libros">Biblioteca</a><a onClick={() => setMenuOpen(false)} href="#contacto">Contacto</a></nav>}
    </header>
  )
}

function Hero() {
  const benefits = [
    { icon: Leaf, title: 'Flores frescas', sub: 'de productores locales' },
    { icon: Truck, title: 'Entrega rápida', sub: 'en toda la ciudad' },
    { icon: ShieldCheck, title: 'Garantía de', sub: 'frescura y calidad' },
    { icon: Heart, title: 'Diseños únicos', sub: 'hechos con cariño' },
  ]
  return (
    <section id="inicio" className="container-site pt-0">
      <div className="flower-hero relative flex min-h-[510px] flex-col justify-center overflow-hidden rounded-[22px] px-7 py-12 text-white sm:px-12 lg:min-h-[570px] lg:px-16">
        <div className="relative z-10 max-w-[440px]">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#dce4bd]">Un detalle que florece</p>
          <h1 className="serif-heading max-w-[430px] text-[48px] leading-[.94] sm:text-[58px] lg:text-[66px]">Flores frescas que hablan de lo que importa</h1>
          <p className="mt-5 max-w-[360px] text-[13px] leading-[1.8] text-white/85 sm:text-[14px]">Ramos elegantes y composiciones artesanales para celebrar la vida, expresar cariño y convertir cualquier día en un recuerdo especial.</p>
          <a href="#flores" className="mt-7 inline-flex items-center gap-5 rounded-full bg-[#a0ad6b] px-6 py-3.5 text-[11px] font-semibold text-white transition hover:bg-[#899755]">Elegir mi ramo <ArrowRight size={15} /></a>
        </div>
        <div className="absolute bottom-7 left-7 right-7 z-10 grid grid-cols-2 gap-4 border-t border-white/20 pt-5 sm:left-12 sm:right-12 sm:grid-cols-4 lg:left-16 lg:right-16">
          {benefits.map(({ icon: Icon, title, sub }) => <div key={title} className="flex items-center gap-2.5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10"><Icon size={17} strokeWidth={1.5} /></span><span className="text-[10px] leading-[1.4] text-white/90"><b className="block font-semibold">{title}</b>{sub}</span></div>)}
        </div>
        <div className="pointer-events-none absolute -right-5 top-1/3 hidden rotate-12 text-white/35 lg:block"><Flower2 size={110} strokeWidth={.45} /></div>
      </div>
    </section>
  )
}

function FlowerCategories() {
  return (
    <section id="flores" className="bg-[#faf9f4] py-16 sm:py-20">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[.85fr_2.2fr] lg:gap-12">
        <div className="max-w-[330px]">
          <p className="eyebrow">Para momentos inolvidables</p>
          <h2 className="serif-heading mt-3 text-[39px] leading-[.98] text-[#252920] sm:text-[45px]">Flores que hacen cada día especial</h2>
          <p className="mt-4 text-[12px] leading-[1.85] text-[#77786c]">Desde un gesto espontáneo hasta una gran celebración, descubre arreglos creados para acompañar tus momentos más importantes.</p>
          <a href="#planes" className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#8c906b] px-5 py-3 text-[10px] font-semibold text-[#606b48] transition hover:bg-[#e9eadf]">Descubrir los arreglos <ArrowRight size={14} /></a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {flowerCategories.map((item, index) => <a key={item.title} href="#planes" className={`category-photo group relative isolate flex aspect-[.72] min-h-[215px] items-end overflow-hidden rounded-[15px] bg-[#d4d1c5] sm:aspect-[.7] ${index === 3 ? 'sm:mt-0' : ''}`}><img src={item.image} alt={item.alt} className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" /><span className="relative z-10 w-full p-4 text-[13px] font-semibold leading-tight text-white sm:text-[14px]">{item.title.split('\n').map((line) => <span key={line} className="block">{line}</span>)}<span className="mt-3 grid h-7 w-7 place-items-center rounded-full bg-white/20 backdrop-blur-sm"><ArrowRight size={14} /></span></span></a>)}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const [annual, setAnnual] = useState(false)
  return (
    <section id="planes" className="bg-white py-20 sm:py-24">
      <div className="container-site">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="eyebrow">Crece con intención</p>
          <h2 className="mt-3 text-[38px] font-semibold leading-[1.03] tracking-[-.055em] text-[#181a18] sm:text-[49px]">Chill Plans for Every<br className="hidden sm:block" /> Eco-Friendly Dream</h2>
          <p className="mx-auto mt-4 max-w-[520px] text-[12px] leading-[1.75] text-[#777a75]">No importa si estás empezando o liderando un gran proyecto: tenemos un plan flexible para impulsar tus objetivos sostenibles.</p>
          <div className="mt-7 inline-flex rounded-full bg-[#f0f1ee] p-1">
            <button onClick={() => setAnnual(false)} className={`rounded-full px-5 py-2 text-[10px] font-bold uppercase tracking-wide transition ${!annual ? 'bg-[#9bdc62] text-[#22301c] shadow-sm' : 'text-[#696d66]'}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`rounded-full px-5 py-2 text-[10px] font-bold uppercase tracking-wide transition ${annual ? 'bg-[#9bdc62] text-[#22301c] shadow-sm' : 'text-[#696d66]'}`}>Yearly <span className="ml-1 text-[8px]">−20%</span></button>
          </div>
        </div>
        <div className="mx-auto mt-8 grid max-w-[1080px] gap-4 md:grid-cols-3 md:gap-5">
          {plans.map(({ name, price, yearly, description, features, icon: Icon, featured }) => <article key={name} className={`relative rounded-[19px] p-6 sm:p-7 ${featured ? 'bg-[#20211f] text-white shadow-[0_18px_40px_rgba(0,0,0,.15)]' : 'bg-[#f3f4f2] text-[#20231f]'}`}>
            {featured && <span className="absolute right-5 top-5 rounded-full bg-[#9bdc62] px-3 py-1 text-[9px] font-bold text-[#1d2a17]">Popular</span>}
            <span className={`grid h-10 w-10 place-items-center rounded-full ${featured ? 'bg-white text-[#20211f]' : 'bg-white text-[#343b30]'}`}><Icon size={17} /></span>
            <h3 className="mt-5 text-[18px] font-semibold tracking-tight">{name}</h3>
            <p className={`mt-2 min-h-[42px] text-[11px] leading-[1.55] ${featured ? 'text-white/65' : 'text-[#777a73]'}`}>{description}</p>
            <div className="mt-4 flex items-end gap-2"><span className="text-[34px] font-medium leading-none tracking-[-.06em]">${annual ? yearly : price}</span><span className={`pb-1 text-[10px] ${featured ? 'text-white/60' : 'text-[#777a73]'}`}>{annual ? '/ yearly' : '/ monthly'}</span></div>
            <a href="#contacto" className={`mt-5 flex w-full items-center justify-center rounded-md py-3 text-[9px] font-bold uppercase tracking-[.08em] transition ${featured ? 'bg-white text-[#20211f] hover:bg-[#e8e8e4]' : 'bg-white text-[#22251f] hover:bg-[#e4e8dc]'}`}>Start now</a>
            <p className={`mb-3 mt-5 text-[11px] font-semibold ${featured ? 'text-white/85' : 'text-[#373a34]'}`}>Features</p>
            <ul className="space-y-2.5">{features.map((feature) => <li key={feature} className={`flex gap-2 text-[10px] leading-[1.4] ${featured ? 'text-white/75' : 'text-[#666a62]'}`}><Check size={12} className="shrink-0" />{feature}</li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>
  )
}

function BooksSection({ cartCount, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('')
  const filteredBooks = useMemo(() => books, [])
  return (
    <section id="libros" className="bg-[#faf9f5] py-16 sm:py-20">
      <div className="container-site">
        <div className="flex items-end justify-between gap-4">
          <div><p className="eyebrow">Browse by category</p><h2 className="serif-heading mt-1 text-[34px] leading-none text-[#252820] sm:text-[39px]">Find Your Next Read</h2></div>
          <a href="#best-sellers" className="mb-1 hidden items-center gap-2 text-[9px] font-bold uppercase tracking-wide text-[#44493c] sm:flex">View all categories <ArrowRight size={13} /></a>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {bookCategories.map(({ name, subtitle, image, icon: Icon }) => <button key={name} onClick={() => setActiveCategory(activeCategory === name ? '' : name)} className={`book-category group relative isolate flex aspect-[1.15] flex-col items-center justify-center overflow-hidden rounded-[10px] px-2 text-center text-white transition ring-offset-2 ${activeCategory === name ? 'ring-2 ring-[#899866]' : ''}`}><img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /><span className="relative z-10 mb-2 grid h-11 w-11 place-items-center rounded-full border border-white/50 bg-black/20 backdrop-blur-sm"><Icon size={20} strokeWidth={1.4} /></span><span className="relative z-10 text-[11px] font-bold uppercase tracking-[.06em]">{name}</span><span className="relative z-10 mt-1 text-[9px] text-white/80">{subtitle}</span></button>)}
        </div>
        <div id="best-sellers" className="mt-12 flex items-end justify-between gap-4">
          <div><p className="eyebrow">Bestsellers</p><h2 className="serif-heading mt-1 text-[33px] leading-none text-[#252820] sm:text-[39px]">Readers’ All-Time Favorites</h2></div>
          <div className="flex items-center gap-3"><span className="hidden text-[10px] text-[#77796f] sm:inline">{cartCount} in bag</span><a href="#contacto" className="mb-1 hidden items-center gap-2 text-[9px] font-bold uppercase tracking-wide text-[#44493c] sm:flex">View all books <ArrowRight size={13} /></a></div>
        </div>
        {activeCategory && <p className="mt-3 text-[11px] text-[#78815f]">Categoría seleccionada: <b>{activeCategory}</b> — mostrando una selección de nuestros favoritos.</p>}
        <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-6 md:gap-x-5">
          {filteredBooks.map((book) => <article key={book.isbn} className="group min-w-0">
            <div className="relative mx-auto flex aspect-[.68] w-full max-w-[190px] items-center justify-center overflow-hidden rounded-[3px] bg-[#e4e0d7]">
              <img src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`} alt={`Portada de ${book.title}`} className="book-cover h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextElementSibling?.classList.remove('hidden'); event.currentTarget.nextElementSibling?.classList.add('flex') }} />
              <div className="absolute inset-0 hidden items-center justify-center bg-[#e8e0d1] p-3 text-center"><span className="serif-heading text-[18px] font-semibold text-[#655b49]">{book.title}</span></div>
            </div>
            <h3 className="mt-3 line-clamp-1 text-[10px] font-bold text-[#282a24]">{book.title}</h3>
            <p className="mt-0.5 text-[9px] text-[#77796f]">{book.author}</p>
            <div className="mt-1.5 flex items-center gap-1 text-[#b68a42]"><Star size={10} fill="currentColor" /><span className="text-[9px] font-semibold text-[#626354]">{book.rating}</span><span className="text-[8px] text-[#98988c]">({book.reviews})</span></div>
            <div className="mt-2 flex items-center justify-between"><span className="text-[11px] font-bold text-[#282a24]">${book.price}</span><button onClick={() => onAddToCart(book)} aria-label={`Añadir ${book.title} al carrito`} className="grid h-7 w-7 place-items-center rounded-full border border-[#deded5] text-[#3d4439] transition hover:border-[#7d8c5a] hover:bg-[#e9ecdf]"><ShoppingBag size={13} /></button></div>
          </article>)}
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const handleSubmit = (event) => {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }
  return (
    <section className="bg-[#faf9f5] pb-7">
      <div className="container-site">
        <div className="newsletter-bg flex min-h-[235px] items-center rounded-[13px] px-6 py-8 text-white sm:px-10 lg:px-14">
          <div className="max-w-[420px]">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d5d9b4]">Be part of our reading community</p>
            <h2 className="serif-heading mt-2 text-[34px] leading-[.98] sm:text-[40px]">Get Updates, Exclusive<br />Deals & Book Picks</h2>
            <p className="mt-3 max-w-[335px] text-[10px] leading-[1.6] text-white/75">Suscríbete para recibir novedades, recomendaciones y descubrir tu próxima lectura favorita.</p>
            <form onSubmit={handleSubmit} className="mt-4 flex max-w-[370px] gap-2">
              <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" className="min-w-0 flex-1 rounded-[3px] border border-white/30 bg-white px-3 py-3 text-[10px] text-[#242820] outline-none placeholder:text-[#999b91] focus:ring-2 focus:ring-[#c0ce91]" />
              <button className="rounded-[3px] bg-[#bd995a] px-4 text-[9px] font-bold uppercase tracking-wide text-white transition hover:bg-[#a98343]">{subscribed ? 'Joined!' : 'Subscribe'}</button>
            </form>
            {subscribed && <p className="mt-2 text-[10px] text-[#e2e9c7]">¡Gracias! Te has suscrito correctamente.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustBar() {
  const items = [
    { icon: Bookmark, title: 'Handpicked', sub: 'Books' },
    { icon: Users, title: 'Trusted by', sub: 'Book Lovers' },
    { icon: ShieldCheck, title: 'Quality You', sub: 'Can Trust' },
    { icon: Heart, title: 'Stories That', sub: 'Stay Forever' },
  ]
  return <section className="border-b border-[#ebe9df] bg-[#fbfaf6] py-5"><div className="container-site grid grid-cols-2 gap-5 sm:grid-cols-4">{items.map(({ icon: Icon, title, sub }) => <div key={title} className="flex items-center justify-center gap-3 text-[#333b32]"><Icon size={24} strokeWidth={1.45} /><span className="text-[9px] font-semibold leading-[1.4]">{title}<br />{sub}</span></div>)}</div></section>
}

function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <footer id="contacto" className="bg-[#1e3025] py-10 text-white">
      <div className="container-site">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_.8fr_.8fr_1.35fr]">
          <div>
            <div className="flex items-center gap-2"><BookOpen size={27} strokeWidth={1.2} className="text-[#c4b37d]" /><span className="serif-heading text-[24px] font-semibold">PAGE & PINE</span></div>
            <p className="mt-4 max-w-[230px] text-[10px] leading-[1.8] text-white/65">Creemos que los libros tienen el poder de abrir nuevos mundos y transformar cada día.</p>
            <div className="mt-5 flex gap-3 text-white/75"><a href="#contacto" aria-label="Facebook" className="transition hover:text-white"><Facebook size={15} /></a><a href="#contacto" aria-label="Instagram" className="transition hover:text-white"><Instagram size={15} /></a><a href="#contacto" aria-label="Mensajes" className="transition hover:text-white"><MessageCircle size={15} /></a><a href="#contacto" aria-label="YouTube" className="transition hover:text-white"><Youtube size={15} /></a></div>
          </div>
          <div><h3 className="text-[10px] font-bold uppercase tracking-[.14em]">Shop</h3><ul className="mt-4 space-y-2 text-[10px] text-white/65"><li><a href="#libros" className="hover:text-white">All Books</a></li><li><a href="#libros" className="hover:text-white">New Arrivals</a></li><li><a href="#best-sellers" className="hover:text-white">Bestsellers</a></li><li><a href="#libros" className="hover:text-white">Special Offers</a></li><li><a href="#libros" className="hover:text-white">Gift Cards</a></li></ul></div>
          <div><h3 className="text-[10px] font-bold uppercase tracking-[.14em]">Help</h3><ul className="mt-4 space-y-2 text-[10px] text-white/65"><li><a href="#contacto" className="hover:text-white">FAQs</a></li><li><a href="#contacto" className="hover:text-white">Shipping & Delivery</a></li><li><a href="#contacto" className="hover:text-white">Returns & Refunds</a></li><li><a href="#contacto" className="hover:text-white">Track Order</a></li><li><a href="#contacto" className="hover:text-white">Contact Us</a></li></ul></div>
          <div><h3 className="text-[10px] font-bold uppercase tracking-[.14em]">About</h3><ul className="mt-4 space-y-2 text-[10px] text-white/65"><li><a href="#contacto" className="hover:text-white">Our Story</a></li><li><a href="#contacto" className="hover:text-white">Careers</a></li><li><a href="#contacto" className="hover:text-white">Blog</a></li><li><a href="#contacto" className="hover:text-white">Privacy Policy</a></li><li><a href="#contacto" className="hover:text-white">Terms & Conditions</a></li></ul></div>
          <div><h3 className="text-[10px] font-bold uppercase tracking-[.14em]">Newsletter</h3><p className="mt-4 text-[10px] text-white/65">Join our community of readers.</p><form onSubmit={(event) => { event.preventDefault(); if (email.trim()) setDone(true) }} className="mt-3 flex gap-1.5"><input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email" className="min-w-0 flex-1 rounded-[3px] bg-white px-3 py-2.5 text-[9px] text-[#252b24] outline-none" /><button className="rounded-[3px] bg-[#bd995a] px-3 text-[8px] font-bold uppercase">{done ? 'Done' : 'Subscribe'}</button></form><div className="mt-4 flex items-center gap-2 text-white/80"><span className="rounded bg-white px-2 py-1 text-[8px] font-black text-[#1d3024]">VISA</span><span className="rounded bg-white px-2 py-1 text-[8px] font-black text-[#bb3737]">●●</span><span className="rounded bg-white px-2 py-1 text-[8px] font-black text-[#1d3024]">PayPal</span><span className="rounded bg-white px-2 py-1 text-[8px] font-black text-[#1d3024]">Pay</span></div></div>
        </div>
        <div className="mt-9 border-t border-white/15 pt-5 text-center text-[9px] text-white/45">© 2025 Page & Pine Bookshop. All rights reserved.</div>
      </div>
    </footer>
  )
}

export default function App() {
  const [cart, setCart] = useState([])
  const addToCart = (book) => setCart((previous) => [...previous, book.title])
  return <><Header cartCount={cart.length} /><main><Hero /><FlowerCategories /><Pricing /><BooksSection cartCount={cart.length} onAddToCart={addToCart} /><Newsletter /><TrustBar /></main><Footer /></>
}
