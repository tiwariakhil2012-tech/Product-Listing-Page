import { useState } from 'react'

const navLinks = ['Home', 'Plants', 'Deals', 'About']

const trendingPlants = [
  {
    title: 'Snake Plant',
    subtitle: 'Low light • air purifying',
    price: '$28',
    image:
      'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=900&q=80',
    badge: 'Best Seller',
  },
  {
    title: 'Monstera',
    subtitle: 'Statement leaf • easy care',
    price: '$42',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    badge: 'New',
  },
  {
    title: 'Peace Lily',
    subtitle: 'Moist air • elegant bloom',
    price: '$32',
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
    badge: 'Trending',
  },
]

const topSellingPlants = [
  {
    title: 'Pothos',
    subtitle: 'Trailing vines',
    price: '$24',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Fiddle Leaf',
    subtitle: 'Large sculptural leaves',
    price: '$46',
    image:
      'https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'ZZ Plant',
    subtitle: 'Hard to kill',
    price: '$35',
    image:
      'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Rubber Plant',
    subtitle: 'Glossy leaves',
    price: '$39',
    image:
      'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Aloe Vera',
    subtitle: 'Healing plant',
    price: '$18',
    image:
      'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Bird of Paradise',
    subtitle: 'Tropical statement',
    price: '$50',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
  },
]

const reviews = [
  {
    name: 'Aisha',
    role: 'Plant lover',
    quote:
      'The collection feels curated and luxurious. Delivery arrived safely and every plant looked vibrant.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Marcus',
    role: 'Interior designer',
    quote:
      'The styling and guidance made it effortless to pick the right plants for my living room.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Jules',
    role: 'First-time buyer',
    quote:
      'Everything from the interface to the packaging feels premium. I recommend them to everyone.',
    image:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=200&q=80',
  },
]

function Button({ children, variant = 'primary', className = '' }) {
  const base = 'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2'
  const styles =
    variant === 'secondary'
      ? 'border border-emerald-500 text-emerald-400 hover:bg-emerald-500/10'
      : 'bg-emerald-600 text-white hover:bg-emerald-700'

  return (
    <a href="#" className={`${base} ${styles} ${className}`}>
      {children}
    </a>
  )
}

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">{eyebrow}</p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-gray-400">{description}</p>
    </div>
  )
}

function Navbar({ currentPage, setCurrentPage }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
      <a href="#" className="flex items-center gap-3 text-lg font-semibold text-white">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-white">P</span>
        Plantly
      </a>

      <nav className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
        {navLinks.map((link) => (
          <a
            key={link}
            href="#"
            onClick={(event) => {
              if (link === 'Home') {
                event.preventDefault()
                setCurrentPage('home')
              }
            }}
            className="transition hover:text-emerald-400 cursor-pointer"
          >
            {link}
          </a>
        ))}
      </nav>

      <div className="hidden items-center gap-2 md:flex">
        <button
          type="button"
          onClick={() => setCurrentPage('home')}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${currentPage === 'home' ? 'bg-emerald-600 text-white' : 'border border-gray-600 text-gray-300 hover:border-emerald-400 hover:text-emerald-400'}`}
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => setCurrentPage('product')}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${currentPage === 'product' ? 'bg-emerald-600 text-white' : 'border border-gray-600 text-gray-300 hover:border-emerald-400 hover:text-emerald-400'}`}
        >
          Product Page
        </button>
      </div>

      <div className="hidden items-center gap-3 md:flex">
        <button aria-label="Search" className="rounded-full border border-gray-600 p-3 transition hover:border-emerald-400 hover:text-emerald-400">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-4.2-4.2" />
          </svg>
        </button>
        <button aria-label="Cart" className="rounded-full border border-gray-600 p-3 transition hover:border-emerald-400 hover:text-emerald-400">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
            <path d="M3 4h2l2 10h10l2-6H7" />
            <circle cx="10" cy="19" r="1.5" />
            <circle cx="17" cy="19" r="1.5" />
          </svg>
        </button>
        <button aria-label="Profile" className="rounded-full border border-gray-600 p-3 transition hover:border-emerald-400 hover:text-emerald-400">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20a7 7 0 0 1 14 0" />
          </svg>
        </button>
      </div>

      <button
        aria-label="Toggle menu"
        className="rounded-full border border-gray-600 p-2.5 md:hidden"
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-4 right-4 top-20 rounded-3xl border border-gray-700 bg-[#243627] p-5 shadow-xl md:hidden">
          <nav className="flex flex-col gap-4 text-sm font-medium text-gray-300">
            {navLinks.map((link) => (
              <a key={link} href="#" className="transition hover:text-emerald-400">
                {link}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2">
              <button type="button" onClick={() => { setCurrentPage('home'); setOpen(false) }} className="rounded-full border border-gray-600 px-4 py-2 text-left text-sm font-semibold text-gray-300">
                Home
              </button>
              <button type="button" onClick={() => { setCurrentPage('product'); setOpen(false) }} className="rounded-full border border-gray-600 px-4 py-2 text-left text-sm font-semibold text-gray-300">
                Product Page
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

function HeroBanner() {
  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-20 pt-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-24 lg:pt-8">
      <div className="rounded-[2rem] bg-[#243627] p-8 sm:p-10 lg:p-12">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Fresh greenery</p>
        <h1 className="max-w-xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          Bring calm to your space with the perfect plants.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-400">
          Discover curated indoor plants, stylish planters, and simple care tips designed for your home.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button>Shop now</Button>
          <Button variant="secondary">Explore collection</Button>
        </div>
        <div className="mt-10 flex flex-wrap gap-8 text-sm text-gray-400">
          <div>
            <p className="text-2xl font-semibold text-white">4.9/5</p>
            <p>Rated by plant lovers</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-white">24h</p>
            <p>Fast dispatch</p>
          </div>
        </div>
      </div>
      <div className="overflow-hidden rounded-[2rem] bg-[#0f1612]">
        <img
          src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1400&q=80"
          alt="Curated indoor plants arranged in a stylish living room"
          className="h-full min-h-[320px] w-full object-cover opacity-90"
        />
      </div>
    </section>
  )
}

function PlantCard({ title, subtitle, price, image, badge }) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl hover:border-emerald-500/50">
      <div className="relative p-4">
        <img src={image} alt={title} className="h-56 w-full rounded-[1.25rem] object-cover" />
        {badge && (
          <span className="absolute left-7 top-7 rounded-full bg-emerald-600/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            {badge}
          </span>
        )}
      </div>
      <div className="px-5 pb-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm text-gray-300">{subtitle}</p>
          </div>
          <p className="text-lg font-semibold text-emerald-400">{price}</p>
        </div>
      </div>
    </article>
  )
}

function TestimonialCard({ name, role, quote, image }) {
  return (
    <article className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <img src={image} alt={name} className="h-14 w-14 rounded-full object-cover" />
        <div>
          <h3 className="font-semibold text-white">{name}</h3>
          <p className="text-sm text-gray-400">{role}</p>
        </div>
      </div>
      <p className="mt-5 text-base leading-7 text-gray-300">“{quote}”</p>
      <div className="mt-4 flex gap-1 text-amber-400">
        {Array.from({ length: 5 }).map((_, index) => (
          <span key={index}>★</span>
        ))}
      </div>
    </article>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gray-700 bg-[#0f1612]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_0.9fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3 text-lg font-semibold text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-white">P</span>
            Plantly
          </div>
          <p className="mt-4 max-w-sm text-base leading-7 text-gray-400">
            Modern plants, elevated essentials, and care support for every room in your home.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Quick links</h3>
          <ul className="mt-4 space-y-3 text-sm text-gray-400">
            <li><a href="#" className="transition hover:text-emerald-400">Our story</a></li>
            <li><a href="#" className="transition hover:text-emerald-400">Shop</a></li>
            <li><a href="#" className="transition hover:text-emerald-400">Care guide</a></li>
            <li><a href="#" className="transition hover:text-emerald-400">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Stay in the loop</h3>
          <form className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="email">Email address</label>
            <input id="email" type="email" placeholder="Email address" className="w-full rounded-full border border-gray-600 bg-[#243627] px-4 py-3 text-sm text-gray-200 placeholder-gray-500 outline-none ring-0 focus:border-emerald-400" />
            <button type="submit" className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700">Subscribe</button>
          </form>
          <div className="mt-6 flex gap-3">
            {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
              <a key={social} href="#" className="rounded-full border border-gray-600 px-3 py-2 text-sm text-gray-400 transition hover:border-emerald-400 hover:text-emerald-400">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <main>
      <HeroBanner />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <SectionTitle
          eyebrow="Trending plants"
          title="A curated mix of nature and texture"
          description="The newest arrivals are packed with sculptural shape, easy care, and a fresh botanical look for your home."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {trendingPlants.map((plant) => (
            <PlantCard key={plant.title} {...plant} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            eyebrow="Top selling"
            title="Best picks for every corner"
            description="These customer favorites are loved for their lasting beauty and effortless styling."
          />
          <a href="#" className="text-sm font-semibold text-emerald-400 transition hover:text-emerald-300">
            See all plants →
          </a>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {topSellingPlants.map((plant) => (
            <PlantCard key={plant.title} {...plant} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="overflow-hidden rounded-[2rem] bg-[#243627] p-8 sm:p-10 lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10 lg:p-12">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">O₂ plants</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Add a refreshing burst of green to your room.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-gray-400">
              These air-loving plants soften the space and bring a fresh, calming energy to your everyday routine.
            </p>
            <div className="mt-8">
              <Button>Discover oxygen plants</Button>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?auto=format&fit=crop&w=1200&q=80"
            alt="A bright indoor plant corner with oxygen-rich greens"
            className="mt-8 h-72 w-full rounded-[1.5rem] object-cover opacity-90 lg:mt-0"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <SectionTitle
          eyebrow="Customer reviews"
          title="Loved by people who decorate with intention"
          description="Every purchase comes with thoughtful packaging, premium quality, and support from our care team."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {reviews.map((review) => (
            <TestimonialCard key={review.name} {...review} />
          ))}
        </div>
      </section>
    </main>
  )
}

function ProductPage() {
  const feature = {
    title: 'Pothos',
    price: '$24',
    description: 'A trailing vine with lush green leaves that adds calm and softness to any room.',
    image:
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <section className="grid gap-8 rounded-[2rem] bg-[#243627] p-8 shadow-sm lg:grid-cols-[1.05fr_0.95fr] lg:p-12">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">Featured product</p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">{feature.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-gray-400">{feature.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="text-3xl font-semibold text-emerald-400">{feature.price}</span>
            <Button>Buy now</Button>
            <Button variant="secondary">Add to wishlist</Button>
          </div>
          <ul className="mt-8 grid gap-3 text-sm text-gray-300 sm:grid-cols-2">
            <li className="rounded-2xl border border-gray-700 px-4 py-3">Low light friendly</li>
            <li className="rounded-2xl border border-gray-700 px-4 py-3">Air-purifying foliage</li>
            <li className="rounded-2xl border border-gray-700 px-4 py-3">Easy-care trailing vines</li>
            <li className="rounded-2xl border border-gray-700 px-4 py-3">Ships in 24 hours</li>
          </ul>
        </div>
        <div className="overflow-hidden rounded-[1.75rem] bg-[#0f1612]">
          <img src={feature.image} alt={feature.title} className="h-full min-h-[320px] w-full object-cover" />
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-gray-700 bg-[#243627] p-8">
          <h2 className="text-2xl font-semibold text-white">Why plant lovers choose it</h2>
          <p className="mt-4 text-base leading-7 text-gray-400">
            This plant brings soft movement, a fresh green look, and low-maintenance charm to shelves, desks, and hanging planters.
          </p>
        </div>
        <div className="rounded-[2rem] border border-gray-700 bg-[#243627] p-8">
          <h2 className="text-2xl font-semibold text-white">Care guide</h2>
          <p className="mt-4 text-base leading-7 text-gray-400">
            Keep it in bright indirect light, water when the top layer of soil feels dry, and rotate occasionally for balanced growth.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle
          eyebrow="Related picks"
          title="More plants to style your space"
          description="These favorites pair beautifully with the featured plant and keep the collection feeling cohesive."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {topSellingPlants.slice(0, 3).map((plant) => (
            <PlantCard key={plant.title} {...plant} />
          ))}
        </div>
      </section>
    </main>
  )
}

function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="min-h-screen bg-[#1a2217] text-gray-200">
      <Navbar currentPage={page} setCurrentPage={setPage} />
      {page === 'home' ? <HomePage /> : <ProductPage />}
      <Footer />
    </div>
  )
}

export default App
