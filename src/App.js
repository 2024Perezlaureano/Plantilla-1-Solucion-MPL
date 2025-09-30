// App.js
import React from 'react';
import './App.css';

const App = () => {
  return (
    <div className="App">
      {/* Header/Navigation */}
      <Header />
      
      {/* Hero Section */}
      <Hero />
      
      {/* About Section */}
      <About />
      
      {/* Services Section */}
      <Services />
      
      {/* Portfolio/Projects */}
      <Portfolio />
      
      {/* Team Section */}
      <Team />
      
      {/* Contact Section */}
      <Contact />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="header">
      <div className="container">
      <div className="nav-brand">
  <img 
  style={{ position: 'relative' }} 
  width="190" 
  height="auto"
  src="/favicon.png" 
  alt="Logo de la marca" 
  className="logo-img" 
/>
</div>
        <button 
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#servicios">Servicios</a>
          <a href="#portafolio">Portafolio</a>
          <a href="#equipo">Equipo</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </header>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Transformamos tus ideas en realidad</h1>
          <p>Soluciones innovadoras para impulsar tu negocio al siguiente nivel</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Conoce Más</button>
            <button className="btn btn-secondary">Contactar</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="placeholder-image">Imagen Hero</div>
        </div>
      </div>
    </section>
  );
};

// About Section
const About = () => {
  return (
    <section id="nosotros" className="about">
      <div className="container">
        <div className="section-header">
          <h2>Sobre Nosotros</h2>
          <p>Conoce más sobre nuestra empresa y valores</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Más de 10 años de experiencia</h3>
            <p>
              Somos una empresa dedicada a proporcionar soluciones excepcionales 
              para nuestros clientes. Nuestra misión es impulsar el crecimiento 
              y éxito de tu negocio.
            </p>
            
            <div className="features">
              <div className="feature">
                <h4>✓ Innovación</h4>
                <p>Siempre a la vanguardia tecnológica</p>
              </div>
              <div className="feature">
                <h4>✓ Calidad</h4>
                <p>Comprometidos con la excelencia</p>
              </div>
              <div className="feature">
                <h4>✓ Soporte</h4>
                <p>Ayuda continua 24/7</p>
              </div>
            </div>
          </div>
          
          <div className="about-stats">
            <div className="stat">
              <h3>500+</h3>
              <p>Proyectos Completados</p>
            </div>
            <div className="stat">
              <h3>150+</h3>
              <p>Clientes Satisfechos</p>
            </div>
            <div className="stat">
              <h3>10+</h3>
              <p>Años de Experiencia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      icon: "💼",
      title: "Consultoría",
      description: "Asesoramiento especializado para tu negocio"
    },
    {
      icon: "🛠️",
      title: "Desarrollo",
      description: "Soluciones tecnológicas a medida"
    },
    {
      icon: "🎨",
      title: "Diseño",
      description: "Diseños modernos y funcionales"
    },
    {
      icon: "📈",
      title: "Marketing",
      description: "Estrategias para crecimiento exponencial"
    }
  ];

  return (
    <section id="servicios" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Nuestros Servicios</h2>
          <p>Soluciones completas para todas tus necesidades</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="btn-service">Saber Más</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Portfolio Section
const Portfolio = () => {
  const projects = [
    { id: 1, name: "Proyecto 1", category: "Web" },
    { id: 2, name: "Proyecto 2", category: "Mobile" },
    { id: 3, name: "Proyecto 3", category: "Design" },
    { id: 4, name: "Proyecto 4", category: "Web" },
    { id: 5, name: "Proyecto 5", category: "Marketing" },
    { id: 6, name: "Proyecto 6", category: "Mobile" }
  ];

  return (
    <section id="portafolio" className="portfolio">
      <div className="container">
        <div className="section-header">
          <h2>Nuestro Portafolio</h2>
          <p>Descubre algunos de nuestros trabajos recientes</p>
        </div>
        
        <div className="portfolio-grid">
          {projects.map(project => (
            <div key={project.id} className="portfolio-item">
              <div className="portfolio-image">
                <div className="placeholder-image">Imagen {project.id}</div>
              </div>
              <div className="portfolio-info">
                <h4>{project.name}</h4>
                <span>{project.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Team Section
const Team = () => {
  const teamMembers = [
    { name: "Ana García", role: "CEO & Fundadora", bio: "Experta en estrategia de negocio" },
    { name: "Carlos López", role: "CTO", bio: "Especialista en tecnología" },
    { name: "María Rodríguez", role: "Diseñadora UX/UI", bio: "Creatividad y funcionalidad" },
    { name: "David Martínez", role: "Desarrollador Senior", bio: "Soluciones técnicas innovadoras" }
  ];

  return (
    <section id="equipo" className="team">
      <div className="container">
        <div className="section-header">
          <h2>Nuestro Equipo</h2>
          <p>Conoce a las personas detrás de nuestro éxito</p>
        </div>
        
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-avatar">
                <div className="placeholder-avatar">Foto</div>
              </div>
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-bio">{member.bio}</p>
              <div className="social-links">
                <span>📱</span>
                <span>💼</span>
                <span>🐦</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensaje enviado. ¡Gracias por contactarnos!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contacto" className="contact">
      <div className="container">
        <div className="section-header">
          <h2>Contáctanos</h2>
          <p>¿Tienes un proyecto en mente? Hablemos</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Información de Contacto</h3>
            <div className="contact-item">
              <strong>📍 Dirección:</strong>
              <p>Av. Principal #123, Ciudad</p>
            </div>
            <div className="contact-item">
              <strong>📞 Teléfono:</strong>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="contact-item">
              <strong>✉️ Email:</strong>
              <p>info@empresa.com</p>
            </div>
            <div className="contact-item">
              <strong>🕒 Horario:</strong>
              <p>Lun - Vie: 9:00 - 18:00</p>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Tu nombre"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Tu email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                placeholder="Tu mensaje"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LogoEmpresa</h3>
            <p>Transformando ideas en soluciones reales desde 2010.</p>
          </div>
          
          <div className="footer-section">
            <h4>Enlaces Rápidos</h4>
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#portafolio">Portafolio</a>
            <a href="#contacto">Contacto</a>
          </div>
          
          <div className="footer-section">
            <h4>Servicios</h4>
            <a href="#servicios">Consultoría</a>
            <a href="#servicios">Desarrollo</a>
            <a href="#servicios">Diseño</a>
            <a href="#servicios">Marketing</a>
          </div>
          
          <div className="footer-section">
            <h4>Síguenos</h4>
            <div className="social-links">
              <span>📘 Facebook</span>
              <span>📷 Instagram</span>
              <span>💼 LinkedIn</span>
              <span>🐦 Twitter</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Nombre Empresa. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default App;