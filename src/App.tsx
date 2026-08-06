import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Compass,
  Heart,
  Luggage,
  MapPin,
  Menu,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';

type Category = 'Tous' | 'Plage' | 'Culture' | 'Aventure';

type Destination = {
  id: string;
  name: string;
  country: string;
  category: Exclude<Category, 'Tous'>;
  duration: string;
  price: number;
  rating: string;
  reviews: number;
  image: string;
  imageAlt: string;
  description: string;
  included: string[];
};

const destinations: Destination[] = [
  {
    id: 'bali',
    name: 'Bali en douceur',
    country: 'Indonésie',
    category: 'Plage',
    duration: '10 jours',
    price: 1290,
    rating: '4,9',
    reviews: 128,
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=960&q=80&fm=webp',
    imageAlt: 'Rizières en terrasses bordées de palmiers à Bali',
    description: 'Entre temples, rizières et rivages paisibles, un itinéraire pensé pour ralentir.',
    included: ['Hébergements sélectionnés', 'Petits-déjeuners', 'Transferts privés'],
  },
  {
    id: 'santorini',
    name: 'Éclats des Cyclades',
    country: 'Grèce',
    category: 'Culture',
    duration: '7 jours',
    price: 990,
    rating: '4,8',
    reviews: 94,
    image:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=960&q=80&fm=webp',
    imageAlt: 'Maisons blanches et dômes bleus dominant la mer à Santorin',
    description: 'Une échappée lumineuse entre villages perchés, mer Égée et tables locales.',
    included: ['Hôtel avec vue', 'Ferry inter-îles', 'Carnet d’adresses local'],
  },
  {
    id: 'maldives',
    name: 'Parenthèse aux Maldives',
    country: 'Maldives',
    category: 'Plage',
    duration: '8 jours',
    price: 1690,
    rating: '4,9',
    reviews: 76,
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=960&q=80&fm=webp',
    imageAlt: 'Bungalows sur pilotis au-dessus d’un lagon turquoise aux Maldives',
    description: 'Un séjour au bord du lagon, à votre rythme, avec les essentiels déjà organisés.',
    included: ['Bungalow sur pilotis', 'Demi-pension', 'Navette aéroport'],
  },
  {
    id: 'madeira',
    name: 'Sentiers de Madère',
    country: 'Portugal',
    category: 'Aventure',
    duration: '6 jours',
    price: 820,
    rating: '4,7',
    reviews: 61,
    image:
      'https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=960&q=80&fm=webp',
    imageAlt: 'Falaises vertes surplombant l’océan à Madère',
    description: 'Une semaine entre levadas, panoramas volcaniques et villages atlantiques.',
    included: ['Randonnées guidées', 'Location de voiture', 'Hébergements de charme'],
  },
];

const categories: Category[] = ['Tous', 'Plage', 'Culture', 'Aventure'];
const favouriteStorageKey = 'voyagesplus-favourites';

function getInitialFavourites(): string[] {
  try {
    const savedFavourites = window.localStorage.getItem(favouriteStorageKey);

    if (!savedFavourites) {
      return [];
    }

    const parsedFavourites: unknown = JSON.parse(savedFavourites);
    return Array.isArray(parsedFavourites)
      ? parsedFavourites.filter((favourite): favourite is string => typeof favourite === 'string')
      : [];
  } catch {
    return [];
  }
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price);
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Tous');
  const [favourites, setFavourites] = useState<string[]>(getInitialFavourites);
  const [selectedDestination, setSelectedDestination] = useState(destinations[0].id);
  const [bookingMessage, setBookingMessage] = useState('');

  const minimumDepartureDate = useMemo(
    () => new Date().toISOString().split('T')[0],
    [],
  );

  const filteredDestinations = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase('fr-FR');

    return destinations.filter((destination) => {
      const matchesCategory =
        selectedCategory === 'Tous' || destination.category === selectedCategory;
      const matchesSearch =
        !normalizedQuery ||
        `${destination.name} ${destination.country} ${destination.category}`
          .toLocaleLowerCase('fr-FR')
          .includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    try {
      window.localStorage.setItem(favouriteStorageKey, JSON.stringify(favourites));
    } catch {
      // The page remains usable when local storage is unavailable.
    }
  }, [favourites]);

  function toggleFavourite(destinationId: string) {
    setFavourites((currentFavourites) =>
      currentFavourites.includes(destinationId)
        ? currentFavourites.filter((favourite) => favourite !== destinationId)
        : [...currentFavourites, destinationId],
    );
  }

  function chooseDestination(destinationId: string) {
    setSelectedDestination(destinationId);
    setBookingMessage('');
    setIsMenuOpen(false);
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
  }

  function handleBookingSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingMessage(
      'Votre demande est prête à être transmise. Dans cette démo, aucune donnée ni aucun paiement ne sont envoyés : connectez un service de réservation avant une mise en production.',
    );
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Aller au contenu principal
      </a>

      <header className="site-header">
        <nav className="nav-container" aria-label="Navigation principale">
          <a className="brand" href="#top" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <Plane size={20} />
            </span>
            <span>VoyagesPlus</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="visually-hidden">{isMenuOpen ? 'Fermer' : 'Ouvrir'} le menu</span>
          </button>

          <div className={`nav-links ${isMenuOpen ? 'is-open' : ''}`} id="primary-navigation">
            <a href="#destinations" onClick={closeMenu}>
              Destinations
            </a>
            <a href="#engagements" onClick={closeMenu}>
              Nos engagements
            </a>
            <a href="#reservation" onClick={closeMenu}>
              Préparer mon séjour
            </a>
            <button className="button button-small" type="button" onClick={() => chooseDestination(selectedDestination)}>
              Créer mon voyage
            </button>
          </div>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-content content-width">
            <p className="eyebrow eyebrow-light">
              <Sparkles size={16} aria-hidden="true" />
              Des séjours conçus avec attention
            </p>
            <h1 id="hero-title">Le voyage qui vous ressemble commence ici.</h1>
            <p className="hero-copy">
              Des itinéraires souples, des adresses choisies et le temps de vivre chaque étape.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#destinations">
                Explorer les séjours
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="text-link text-link-light" href="#engagements">
                Pourquoi voyager avec nous
              </a>
            </div>
            <ul className="hero-highlights" aria-label="Nos garanties">
              <li>
                <Check size={17} aria-hidden="true" />
                Conseils personnalisés
              </li>
              <li>
                <Check size={17} aria-hidden="true" />
                Réservation flexible
              </li>
              <li>
                <Check size={17} aria-hidden="true" />
                Assistance avant le départ
              </li>
            </ul>
          </div>
        </section>

        <section className="destination-section content-width" id="destinations" aria-labelledby="destinations-title">
          <div className="section-heading section-heading-split">
            <div>
              <p className="eyebrow">Nos inspirations</p>
              <h2 id="destinations-title">Choisissez votre prochaine histoire</h2>
            </div>
            <p>
              Des séjours imaginés pour vous laisser de la liberté, sans vous laisser seul face aux détails.
            </p>
          </div>

          <div className="destination-controls">
            <div className="search-field">
              <Search size={19} aria-hidden="true" />
              <label className="visually-hidden" htmlFor="destination-search">
                Rechercher une destination
              </label>
              <input
                id="destination-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Rechercher une destination"
              />
            </div>
            <div className="filter-list" aria-label="Filtrer les destinations">
              {categories.map((category) => (
                <button
                  className={`filter-button ${selectedCategory === category ? 'is-active' : ''}`}
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <p className="result-count" aria-live="polite">
            {filteredDestinations.length} séjour{filteredDestinations.length > 1 ? 's' : ''} à découvrir
          </p>

          {filteredDestinations.length > 0 ? (
            <div className="destination-grid">
              {filteredDestinations.map((destination) => {
                const isFavourite = favourites.includes(destination.id);

                return (
                  <article className="destination-card" key={destination.id}>
                    <div className="card-image-wrap">
                      <img
                        src={destination.image}
                        alt={destination.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="category-badge">{destination.category}</span>
                      <button
                        className={`favourite-button ${isFavourite ? 'is-favourite' : ''}`}
                        type="button"
                        aria-pressed={isFavourite}
                        aria-label={
                          isFavourite
                            ? `Retirer ${destination.name} des favoris`
                            : `Ajouter ${destination.name} aux favoris`
                        }
                        onClick={() => toggleFavourite(destination.id)}
                      >
                        <Heart size={19} fill={isFavourite ? 'currentColor' : 'none'} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="destination-card-content">
                      <div className="destination-location">
                        <MapPin size={17} aria-hidden="true" />
                        {destination.country}
                      </div>
                      <h3>{destination.name}</h3>
                      <p>{destination.description}</p>
                      <ul className="trip-details" aria-label={`Détails de ${destination.name}`}>
                        <li>
                          <Calendar size={16} aria-hidden="true" />
                          {destination.duration}
                        </li>
                        <li>
                          <Star size={16} fill="currentColor" aria-hidden="true" />
                          {destination.rating} ({destination.reviews})
                        </li>
                      </ul>
                      <div className="card-footer">
                        <p>
                          Dès <strong>{formatPrice(destination.price)}</strong>
                          <span>par personne</span>
                        </p>
                        <button className="card-link" type="button" onClick={() => chooseDestination(destination.id)}>
                          Voir l’offre
                          <ArrowRight size={17} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <Compass size={28} aria-hidden="true" />
              <p>Aucun séjour ne correspond à votre recherche.</p>
              <button
                className="text-link"
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tous');
                }}
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </section>

        <section className="commitment-section" id="engagements" aria-labelledby="commitments-title">
          <div className="content-width commitment-layout">
            <div className="commitment-copy">
              <p className="eyebrow eyebrow-light">Voyager, vraiment</p>
              <h2 id="commitments-title">Plus de liberté, moins de logistique.</h2>
              <p>
                Notre rôle est de construire un cadre fiable pour que vous puissiez vous concentrer sur l’essentiel : l’expérience.
              </p>
              <a className="text-link text-link-light" href="#reservation">
                Parler de mon projet
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="commitment-list">
              <article>
                <span className="feature-icon" aria-hidden="true">
                  <Luggage size={22} />
                </span>
                <div>
                  <h3>Un séjour adaptable</h3>
                  <p>Chaque proposition peut être ajustée à votre rythme, à vos envies et à votre budget.</p>
                </div>
              </article>
              <article>
                <span className="feature-icon" aria-hidden="true">
                  <ShieldCheck size={22} />
                </span>
                <div>
                  <h3>Des choix transparents</h3>
                  <p>Ce qui est inclus, ce qui est optionnel et les conditions sont présentés clairement.</p>
                </div>
              </article>
              <article>
                <span className="feature-icon" aria-hidden="true">
                  <Sparkles size={22} />
                </span>
                <div>
                  <h3>Des adresses qui ont du sens</h3>
                  <p>Nous privilégions des étapes cohérentes et des expériences locales plutôt que la course aux lieux.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="booking-section content-width" id="reservation" aria-labelledby="booking-title">
          <div className="booking-intro">
            <p className="eyebrow">Votre projet</p>
            <h2 id="booking-title">Préparons votre escapade</h2>
            <p>
              Dites-nous ce qui vous attire. Cette interface montre le parcours de demande ; elle ne collecte ni ne transmet de données dans cette version démo.
            </p>
            <div className="booking-note">
              <ShieldCheck size={20} aria-hidden="true" />
              <p>Pas de paiement, pas de réservation automatique : une intégration sécurisée est nécessaire avant publication commerciale.</p>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleBookingSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="traveller-name">Votre nom</label>
                <input id="traveller-name" name="name" type="text" autoComplete="name" required />
              </div>
              <div className="form-field">
                <label htmlFor="traveller-email">Votre e-mail</label>
                <input id="traveller-email" name="email" type="email" autoComplete="email" required />
              </div>
            </div>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="destination">Séjour envisagé</label>
                <select
                  id="destination"
                  name="destination"
                  value={selectedDestination}
                  onChange={(event) => setSelectedDestination(event.target.value)}
                >
                  {destinations.map((destination) => (
                    <option key={destination.id} value={destination.id}>
                      {destination.name} — {formatPrice(destination.price)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="departure-date">Date de départ souhaitée</label>
                <input id="departure-date" name="departureDate" type="date" min={minimumDepartureDate} required />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="travel-notes">Parlez-nous de votre voyage <span>(facultatif)</span></label>
              <textarea
                id="travel-notes"
                name="notes"
                rows={4}
                placeholder="Vos envies, votre nombre de voyageurs, votre budget indicatif…"
              />
            </div>
            <button className="button button-primary" type="submit">
              Préparer ma demande
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            {bookingMessage && (
              <p className="form-status" role="status">
                {bookingMessage}
              </p>
            )}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-layout">
          <div>
            <a className="brand brand-footer" href="#top">
              <span className="brand-mark" aria-hidden="true">
                <Plane size={20} />
              </span>
              <span>VoyagesPlus</span>
            </a>
            <p>Une démo front-end pensée comme une expérience de réservation claire et accessible.</p>
          </div>
          <div className="footer-links" aria-label="Liens du projet">
            <a href="#destinations">Destinations</a>
            <a href="#reservation">Préparer un séjour</a>
            <a
              href="https://github.com/millekibrad/agencedevoyage"
              target="_blank"
              rel="noreferrer"
            >
              Voir le code
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
