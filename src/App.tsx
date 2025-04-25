import React from 'react';
import { Plane, MapPin, Calendar, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

function App() {
  return (
    <div>
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <Plane className="me-2" />
            VoyagesPlus
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#destinations">Destinations</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#services">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
              <li className="nav-item">
                <button className="btn btn-primary ms-2">Réserver</button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="position-relative vh-100 d-flex align-items-center" style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>
        <div className="container position-relative text-white">
          <div className="row">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">Découvrez le monde avec nous</h1>
              <p className="lead mb-4">Des voyages inoubliables, des expériences uniques</p>
              <button className="btn btn-primary btn-lg">Explorer nos offres</button>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Destinations */}
      <section id="destinations" className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">Destinations Populaires</h2>
          <div className="row g-4">
            {[
              {
                title: "Bali, Indonésie",
                image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                price: "1299€"
              },
              {
                title: "Santorini, Grèce",
                image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                price: "899€"
              },
              {
                title: "Maldives",
                image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                price: "1599€"
              }
            ].map((destination, index) => (
              <div key={index} className="col-md-4">
                <div className="card h-100">
                  <img src={destination.image} className="card-img-top" alt={destination.title} style={{height: '200px', objectFit: 'cover'}} />
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      <MapPin className="me-2" />
                      <h5 className="card-title mb-0">{destination.title}</h5>
                    </div>
                    <p className="card-text">À partir de {destination.price}</p>
                    <button className="btn btn-primary w-100">Réserver maintenant</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Nos Services</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <Calendar size={48} className="text-primary mb-3" />
              <h3 className="h5">Réservation Flexible</h3>
              <p>Modifiez vos dates sans frais jusqu'à 48h avant le départ</p>
            </div>
            <div className="col-md-4 text-center">
              <MapPin size={48} className="text-primary mb-3" />
              <h3 className="h5">Destinations Exclusives</h3>
              <p>Accédez à des lieux uniques sélectionnés par nos experts</p>
            </div>
            <div className="col-md-4 text-center">
              <Phone size={48} className="text-primary mb-3" />
              <h3 className="h5">Support 24/7</h3>
              <p>Une équipe dédiée à votre service à tout moment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">Contactez-nous</h2>
          <div className="row">
            <div className="col-md-6 mb-4 mb-md-0">
              <div className="d-flex align-items-center mb-3">
                <Phone className="me-2" />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="d-flex align-items-center mb-3">
                <Mail className="me-2" />
                <span>contact@voyagesplus.fr</span>
              </div>
              <div className="d-flex align-items-center">
                <MapPin className="me-2" />
                <span>123 Avenue des Champs-Élysées, Paris</span>
              </div>
            </div>
            <div className="col-md-6">
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Nom" />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Email" />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows={4} placeholder="Message"></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Envoyer</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3">
              <div className="d-flex align-items-center mb-3">
                <Plane className="me-2" />
                <span className="h5 mb-0">VoyagesPlus</span>
              </div>
              <p className="text-muted">Votre partenaire de confiance pour des voyages inoubliables</p>
            </div>
            <div className="col-md-3">
              <h5 className="mb-3">Liens Rapides</h5>
              <ul className="list-unstyled">
                <li><a href="#" className="text-muted text-decoration-none">À propos</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Destinations</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Services</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Contact</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5 className="mb-3">Légal</h5>
              <ul className="list-unstyled">
                <li><a href="#" className="text-muted text-decoration-none">Conditions générales</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Politique de confidentialité</a></li>
                <li><a href="#" className="text-muted text-decoration-none">Mentions légales</a></li>
              </ul>
            </div>
            <div className="col-md-3">
              <h5 className="mb-3">Suivez-nous</h5>
              <div className="d-flex gap-3">
                <a href="#" className="text-muted"><Facebook /></a>
                <a href="#" className="text-muted"><Instagram /></a>
                <a href="#" className="text-muted"><Twitter /></a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;