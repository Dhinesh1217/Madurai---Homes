import { useMemo, useState } from 'react'
import {
  Bath,
  BedDouble,
  Building2,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Square,
  Trees,
  X,
} from 'lucide-react'

type Property = {
  id: number
  title: string
  location: string
  type: 'Flat' | 'Villa' | 'Plot' | 'Commercial' | 'Land'
  price: string
  area: string
  image: string
  featured?: boolean
  verified?: boolean
  bedrooms?: number
  bathrooms?: number
}

const properties: Property[] = [
  { id: 1, title: 'Lake View Premium Apartments', location: 'Anna Nagar', type: 'Flat', price: '₹78 Lakh', area: '1,450 sq.ft', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85', featured: true, verified: true, bedrooms: 3, bathrooms: 3 },
  { id: 2, title: 'Signature Garden Villas', location: 'Tallakulam', type: 'Villa', price: '₹1.60 Cr', area: '2,600 sq.ft', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85', featured: true, verified: true, bedrooms: 4, bathrooms: 4 },
  { id: 3, title: 'DTCP Approved Residential Plot', location: 'Mattuthavani', type: 'Plot', price: '₹36 Lakh', area: '1,200 sq.ft', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85', verified: true },
  { id: 4, title: 'Urban Nest Family Homes', location: 'K.K. Nagar', type: 'Flat', price: '₹52 Lakh', area: '980 sq.ft', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85', bedrooms: 2, bathrooms: 2 },
  { id: 5, title: 'The Palm Independent Villa', location: 'Othakadai', type: 'Villa', price: '₹95 Lakh', area: '1,900 sq.ft', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85', verified: true, bedrooms: 3, bathrooms: 3 },
  { id: 6, title: 'Highway Commercial Parcel', location: 'Avaniyapuram', type: 'Commercial', price: '₹1.25 Cr', area: '3,200 sq.ft', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85', verified: true },
]

const categories = [
  { name: 'Land', count: '42 listings', icon: Trees },
  { name: 'Apartments', count: '128 listings', icon: Building2 },
  { name: 'Villas', count: '64 listings', icon: BedDouble },
  { name: 'Residential Plots', count: '96 listings', icon: Square },
  { name: 'Commercial', count: '38 listings', icon: Building2 },
]

function App() {
  const [intent, setIntent] = useState<'Buy' | 'Rent'>('Buy')
  const [location, setLocation] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [budget, setBudget] = useState('Any Budget')
  const [menuOpen, setMenuOpen] = useState(false)
  const [wishlist, setWishlist] = useState<number[]>([])
  const [toast, setToast] = useState('')

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesLocation = !location || property.location.toLowerCase().includes(location.toLowerCase())
      const matchesCategory = category === 'All Categories' || property.type === category
      return matchesLocation && matchesCategory
    })
  }, [location, category])

  const toggleWishlist = (id: number) => {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const sendWhatsApp = (property?: Property) => {
    const message = property
      ? `Hi, I am interested in ${property.title} at ${property.location}, Madurai.`
      : 'Hi, I would like to book a free site visit in Madurai.'
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(message)}`, '_blank')
  }

  const handleSearch = () => {
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="MaduraiHomes home">
          <span className="brand-mark"><Building2 size={22} /></span>
          <span>Madurai<span>Homes</span></span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          <a href="#properties" onClick={() => setMenuOpen(false)}>Buy</a>
          <a href="#properties" onClick={() => setMenuOpen(false)}>Rent</a>
          <a href="#popular" onClick={() => setMenuOpen(false)}>Locations</a>
          <a href="#why-us" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <button className="post-button" onClick={() => setToast('Listing form opening soon')}>Post Property</button>
          <button className="icon-button" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">MADURAI'S TRUSTED PROPERTY PARTNER</p>
            <h1>Find Your Dream Property <span>in Madurai</span></h1>
            <p className="hero-subtitle">Explore verified homes, plots and commercial spaces across the city.</p>

            <div className="search-panel">
              <div className="intent-tabs">
                {(['Buy', 'Rent'] as const).map((item) => (
                  <button key={item} className={intent === item ? 'active' : ''} onClick={() => setIntent(item)}>{item}</button>
                ))}
              </div>
              <div className="search-fields">
                <label>
                  <span>Location</span>
                  <div className="field-control"><MapPin size={18} /><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Search location" /></div>
                </label>
                <label>
                  <span>Property Type</span>
                  <div className="field-control"><Building2 size={18} /><select value={category} onChange={(event) => setCategory(event.target.value)}><option>All Categories</option><option>Flat</option><option>Villa</option><option>Plot</option><option>Land</option><option>Commercial</option></select><ChevronDown size={16} /></div>
                </label>
                <label>
                  <span>Budget</span>
                  <div className="field-control"><span className="rupee">₹</span><select value={budget} onChange={(event) => setBudget(event.target.value)}><option>Any Budget</option><option>Under ₹50 Lakh</option><option>₹50 Lakh - ₹1 Cr</option><option>Above ₹1 Cr</option></select><ChevronDown size={16} /></div>
                </label>
                <button className="search-button" onClick={handleSearch}><Search size={20} /> Search</button>
              </div>
            </div>
          </div>
        </section>

        <section className="category-strip" aria-label="Property categories">
          {categories.map(({ name, count, icon: Icon }) => (
            <button key={name} onClick={() => { setCategory(name === 'Apartments' ? 'Flat' : name === 'Residential Plots' ? 'Plot' : name); handleSearch() }}>
              <span className="category-icon"><Icon size={24} /></span>
              <span><strong>{name}</strong><small>{count}</small></span>
            </button>
          ))}
        </section>

        <section className="section" id="properties">
          <div className="section-heading">
            <div><p className="section-kicker">HANDPICKED FOR YOU</p><h2>Featured Properties</h2></div>
            <button className="text-button" onClick={() => setToast('All properties are loaded below')}>View all properties <span>→</span></button>
          </div>
          {filteredProperties.length ? (
            <div className="property-grid">
              {filteredProperties.map((property) => (
                <article className="property-card" key={property.id}>
                  <div className="property-image">
                    <img src={property.image} alt={property.title} />
                    {property.featured && <span className="badge featured">Featured</span>}
                    {property.verified && <span className="badge verified"><ShieldCheck size={14} /> Verified</span>}
                    <button className={wishlist.includes(property.id) ? 'heart active' : 'heart'} aria-label="Add to wishlist" onClick={() => toggleWishlist(property.id)}><Heart size={19} fill={wishlist.includes(property.id) ? 'currentColor' : 'none'} /></button>
                  </div>
                  <div className="property-body">
                    <p className="property-type">{property.type}</p>
                    <h3>{property.title}</h3>
                    <p className="location"><MapPin size={15} /> {property.location}, Madurai</p>
                    <div className="property-meta">
                      {property.bedrooms && <span><BedDouble size={16} /> {property.bedrooms} BHK</span>}
                      {property.bathrooms && <span><Bath size={16} /> {property.bathrooms} Bath</span>}
                      <span><Square size={16} /> {property.area}</span>
                    </div>
                    <div className="property-footer">
                      <strong>{property.price}</strong>
                      <button onClick={() => sendWhatsApp(property)}>Enquire <Phone size={15} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><Search size={30} /><h3>No properties found</h3><p>Try another location or property category.</p></div>
          )}
        </section>

        <section className="why-section" id="why-us">
          <div className="why-copy">
            <p className="section-kicker">WHY MADURAIHOMES</p>
            <h2>A simpler way to find the right property</h2>
            <p>Local expertise, transparent listings and end-to-end guidance for every buyer and investor.</p>
          </div>
          <div className="why-grid">
            {[['01', 'Verified Listings', 'Every major property detail is checked before publication.'], ['02', 'Local Expertise', 'Dedicated guidance across Madurai’s fastest-growing locations.'], ['03', 'Complete Support', 'From property discovery to site visits and final documentation.']].map(([number, title, text]) => (
              <div className="why-card" key={number}><strong>{number}</strong><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div><p className="section-kicker">FREE CONSULTATION</p><h2>Ready to find your perfect property?</h2></div>
          <button onClick={() => sendWhatsApp()}><Phone size={18} /> Book a Free Site Visit</button>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><Building2 size={22} /></span><span>Madurai<span>Homes</span></span></a>
        <p>© 2026 MaduraiHomes. Your trusted property partner.</p>
      </footer>

      {toast && <button className="toast" onClick={() => setToast('')}>{toast}<X size={16} /></button>}
    </div>
  )
}

export default App
