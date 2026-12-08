
import "./App.css";

const WHATSAPP_NUMBER = "524531285884";

const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "¡Hola Rafael! Me interesa conocer los productos de Sheló NABEL."
)}`;

const storeLink = "https://shelonabel.net/link/store/858759";

const tiktokLink = "https://www.tiktok.com/@shelonabelconrafael";

function App() {
  return (
    <main>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="#inicio" className="brand">
          <img src="/src/assets/logo.png
          " alt="Sheló NABEL con Rafael" />
          <span>Sheló NABEL <small>con Rafael</small></span>
        </a>

        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#afiliacion">Afiliación</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a
          href={storeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-button"
        >
          Mi tienda <span>↗</span>
        </a>

        <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2.1 7L3 29l6.4-2c2 .9 4.3 1.4 6.6 1.4 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.2c-2 0-4-.5-5.7-1.5l-.4-.2-3.8 1.2 1.2-3.7-.3-.4a10.6 10.6 0 0 1-1.7-5.8C5.3 9.9 10.1 5.2 16 5.2s10.7 4.7 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.3 3.5 5.5 4.8.8.4 1.4.6 1.9.7.8.3 1.5.2 2 .1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4z"
          />
        </svg>
      </a>
        
        
      </header>

      {/* HERO */}
      <section className="hero" id="inicio">
        <div className="hero-decoration decoration-one"></div>
        <div className="hero-decoration decoration-two"></div>

        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot"></span>
            SHELÓ NABEL CON RAFAEL
          </span>

          <h1>
            Descubre una nueva forma de
            <span> consentirte.</span>
          </h1>

          <p>
            Bienvenido a mi espacio. Aquí podrás visitar mi tienda virtual y realizar tus pedidos de manera sencilla. 
            Si estas interesado en convertirte en distribuidor, puedes conocer el proceso de afiliación y comenzar tu propia experiencia con Sheló NABEL.
          </p>

          <div className="hero-buttons">
            <a
              href={storeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
            >
              Explorar tienda <span>↗</span>
            </a>

            <a href="#catalogo" className="button button-secondary">
              Ver catálogo <span>↓</span>
            </a>
          </div>

          <div className="hero-note">
            <span>🌿</span>
            Conoce, descubre y encuentra tus favoritos.
          </div>
        </div>

        <div className="hero-logo">
          <div className="logo-circle">
            <img src="/src/assets/logo.png" alt="Sheló NABEL con Rafael" />
          </div>
          <span className="logo-caption">
            NATURALMENTE CONTIGO
          </span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section">
        <div className="section-heading">
          <span className="eyebrow">BIENVENIDO</span>
          <h2>Un espacio para descubrir.</h2>
          <p>
            Quiero compartir contigo diferentes opciones de productos
            Sheló NABEL. Explora, conoce y encuentra aquello que estás
            buscando.
          </p>
        </div>

        <div className="benefit-grid">
          <article className="benefit-card">
            <div className="benefit-icon">🌱</div>
            <h3>Conoce</h3>
            <p>
              Descubre las diferentes opciones disponibles en el catálogo.
            </p>
          </article>

          <article className="benefit-card">
            <div className="benefit-icon">✨</div>
            <h3>Explora</h3>
            <p>
              Revisa los productos y encuentra tus próximos favoritos.
            </p>
          </article>

          <article className="benefit-card">
            <div className="benefit-icon">💬</div>
            <h3>Conecta</h3>
            <p>
              Si tienes dudas, puedes contactarme directamente.
            </p>
          </article>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="productos">
        <div className="section-heading">
          <span className="eyebrow">DESCUBRE SHELÓ NABEL</span>
          <h2>Encuentra tus favoritos.</h2>
          <p>
            Explora la tienda virtual y conoce todos los productos
            disponibles.
          </p>
        </div>

        <div className="product-banner">
          <div>
            <span className="banner-label">TU PRÓXIMO FAVORITO TE ESPERA</span>
            <h3>Descubre todo lo que tenemos para ti.</h3>
            <p>
              Visita mi tienda virtual para consultar los productos
              disponibles y realizar tus pedidos.
            </p>

            <a
              href={storeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-light"
            >
              Visitar tienda virtual <span>↗</span>
            </a>
          </div>

          <div className="banner-decoration">
            <span>🌿</span>
            <span>✦</span>
            <span>🍃</span>
          </div>
        </div>
      </section>

      
      {/* CATÁLOGO */}
      <section className="catalog-section" id="catalogo">
        <div className="section-heading">
          <span className="section-tag">DESCUBRE NUESTROS PRODUCTOS</span>
          <h2>Explora nuestro catálogo</h2>
          <p>
            Conoce nuestra variedad de productos y encuentra
            los que mejor se adapten a tus necesidades.
          </p>
        </div>

        <div className="catalog-actions">

          <a
            href="/Catalogo2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="catalog-card"
          >
            <span className="catalog-icon">📖</span>
            <h3>Catálogo PDF</h3>
            <p>Consulta los productos y sus presentaciones.</p>
            <span className="catalog-link">
              Consultar catálogo →
            </span>
          </a>

          <a
            href="https://shelonabel.net//link/store/858759"
            target="_blank"
            rel="noopener noreferrer"
            className="catalog-card featured"
          >
            <span className="catalog-icon">🛍️</span>
            <h3>Tienda virtual</h3>
            <p>Explora los productos y realiza tu pedido.</p>
            <span className="catalog-link">
              Visitar tienda →
            </span>
          </a>

        </div>
      </section>

      {/* AFILIACIÓN */}
      <section className="affiliate-section" id="afiliacion">
        <span className="section-tag">CRECE CON NOSOTROS</span>

        <h2>¿Te gustaría emprender?</h2>

        <p>
          ¿Te interesa conocer más sobre Sheló NABEL
          y convertirte en distribuidor?
          Conoce el proceso de afiliación y comienza
          tu propia experiencia.
        </p>

        <a
          href="https://shelonabel.net//RegistroWEBOV.php?idpersona=858759&lang=MX"
          target="_blank"
          rel="noopener noreferrer"
          className="affiliate-button"
        >
          Quiero afiliarme →
        </a>
      </section>


      {/* CONTACT */}
      <section className="contact-section" id="contacto">
        <span className="eyebrow">ESTOY PARA AYUDARTE</span>
        <h2>¿Te interesa algún producto?</h2>
        <p>
          Escríbeme directamente. Con gusto puedo ayudarte a consultar
          información sobre los productos y tu compra.
        </p>

        <div className="contact-buttons">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary"
          >
            WhatsApp <span>↗</span>
          </a>

          <a
            href={tiktokLink}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
          >
            Sígueme en TikTok <span>↗</span>
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <img src="/src/assets/logo.png" alt="Sheló NABEL con Rafael" />
          <div>
            <strong>Sheló NABEL con Rafael</strong>
            <span>Descubre, conoce y encuentra tus favoritos.</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sheló NABEL con Rafael.</span>
          <span>Distribuidor independiente.</span>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2.1 7L3 29l6.4-2c2 .9 4.3 1.4 6.6 1.4 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.2c-2 0-4-.5-5.7-1.5l-.4-.2-3.8 1.2 1.2-3.7-.3-.4a10.6 10.6 0 0 1-1.7-5.8C5.3 9.9 10.1 5.2 16 5.2s10.7 4.7 10.7 10.6S21.9 26.2 16 26.2zm5.9-7.9c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.6-.1-.2-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.3 3.5 5.5 4.8.8.4 1.4.6 1.9.7.8.3 1.5.2 2 .1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.2-.3-.3-.6-.4z"
          />
        </svg>
      </a>
    </main>
  );
}

export default App;
