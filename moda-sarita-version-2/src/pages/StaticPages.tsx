import React, { useState } from 'react';

export const ContactPageV2: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-v2">
      {/* Hero Section */}
      <div className="contact-v2-hero">
        <div className="contact-v2-hero-content">
          <h1 className="contact-v2-title">Conéctate con Nosotros</h1>
          <p className="contact-v2-subtitle">
            Tu estilo merece atención personalizada. Estamos aquí para ayudarte.
          </p>
        </div>
      </div>

      <div className="contact-v2-container">
        {/* Información de Contacto */}
        <div className="contact-v2-info">
          <div className="contact-v2-info-card">
            <div className="contact-v2-info-header">
              <span className="material-symbols-outlined contact-v2-info-icon">store</span>
              <h3 className="contact-v2-info-title">Nuestra Boutique</h3>
            </div>
            
            <div className="contact-v2-info-items">
              <div className="contact-v2-info-item">
                <div className="contact-v2-info-item-icon">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div className="contact-v2-info-item-content">
                  <h4 className="contact-v2-info-item-label">Dirección</h4>
                  <p className="contact-v2-info-item-text">
                    Av. Revolución 123, Centro<br />
                    Huejutla, Hidalgo, México
                  </p>
                </div>
              </div>
              
              <div className="contact-v2-info-item">
                <div className="contact-v2-info-item-icon">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div className="contact-v2-info-item-content">
                  <h4 className="contact-v2-info-item-label">Teléfono</h4>
                  <p className="contact-v2-info-item-text">
                    +52 771 123 4567<br />
                    Lunes a Sábado: 10:00 - 20:00
                  </p>
                </div>
              </div>
              
              <div className="contact-v2-info-item">
                <div className="contact-v2-info-item-icon">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div className="contact-v2-info-item-content">
                  <h4 className="contact-v2-info-item-label">Correo Electrónico</h4>
                  <p className="contact-v2-info-item-text">
                    contacto@modasarita.com<br />
                    Atención en menos de 24 horas
                  </p>
                </div>
              </div>
              
              <div className="contact-v2-info-item">
                <div className="contact-v2-info-item-icon">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div className="contact-v2-info-item-content">
                  <h4 className="contact-v2-info-item-label">Horario de Atención</h4>
                  <p className="contact-v2-info-item-text">
                    Lunes a Viernes: 10:00 - 20:00<br />
                    Sábados: 10:00 - 18:00<br />
                    Domingos: 11:00 - 16:00
                  </p>
                </div>
              </div>
            </div>
            
            <div className="contact-v2-info-map">
              <div className="contact-v2-map-placeholder">
                <span className="material-symbols-outlined">map</span>
                <p>Ubicación de nuestra boutique en el centro de Huejutla</p>
              </div>
            </div>
          </div>
        </div>

        {/* Formulario de Contacto */}
        <div className="contact-v2-form-section">
          <div className="contact-v2-form-header">
            <h2 className="contact-v2-form-title">Envíanos un Mensaje</h2>
            <p className="contact-v2-form-subtitle">
              Completa el formulario y te responderemos lo antes posible
            </p>
          </div>

          {submitted ? (
            <div className="contact-v2-success">
              <div className="contact-v2-success-icon">
                <span className="material-symbols-outlined">check_circle</span>
              </div>
              <h3 className="contact-v2-success-title">¡Mensaje Enviado con Éxito!</h3>
              <p className="contact-v2-success-message">
                Gracias por contactarnos. Hemos recibido tu mensaje y te responderemos 
                en un plazo máximo de 24 horas hábiles.
              </p>
              <button 
                onClick={() => setSubmitted(false)} 
                className="contact-v2-success-btn"
              >
                <span className="material-symbols-outlined">reply</span>
                Enviar Otro Mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-v2-form">
              <div className="contact-v2-form-grid">
                <div className="contact-v2-form-group">
                  <label htmlFor="name" className="contact-v2-form-label">
                    <span className="material-symbols-outlined">person</span>
                    Nombre Completo *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="contact-v2-form-input"
                    placeholder="Ingresa tu nombre completo"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="contact-v2-form-group">
                  <label htmlFor="email" className="contact-v2-form-label">
                    <span className="material-symbols-outlined">mail</span>
                    Correo Electrónico *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="contact-v2-form-input"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                
                <div className="contact-v2-form-group">
                  <label htmlFor="phone" className="contact-v2-form-label">
                    <span className="material-symbols-outlined">call</span>
                    Teléfono (Opcional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="contact-v2-form-input"
                    placeholder="+52 771 123 4567"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                
                <div className="contact-v2-form-group">
                  <label htmlFor="subject" className="contact-v2-form-label">
                    <span className="material-symbols-outlined">subject</span>
                    Asunto *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    className="contact-v2-form-input"
                    placeholder="¿En qué podemos ayudarte?"
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                  />
                </div>
                
                <div className="contact-v2-form-group contact-v2-form-group-full">
                  <label htmlFor="message" className="contact-v2-form-label">
                    <span className="material-symbols-outlined">chat</span>
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    required
                    className="contact-v2-form-textarea"
                    placeholder="Describe tu consulta, sugerencia o solicitud..."
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>
              </div>
              
              {/* CAPTCHA Placeholder */}
              <div className="contact-v2-captcha">
                <div className="contact-v2-captcha-box">
                  <input 
                    type="checkbox" 
                    id="captcha" 
                    required 
                    className="contact-v2-captcha-checkbox"
                  />
                  <label htmlFor="captcha" className="contact-v2-captcha-label">
                    <span className="material-symbols-outlined">shield</span>
                    Confirmo que no soy un robot
                  </label>
                </div>
              </div>
              
              <button type="submit" className="contact-v2-submit-btn">
                <span className="contact-v2-submit-text">Enviar Mensaje</span>
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* FAQ Preview */}
      <div className="contact-v2-faq-preview">
        <div className="contact-v2-faq-preview-content">
          <h3 className="contact-v2-faq-preview-title">¿Tienes preguntas frecuentes?</h3>
          <p className="contact-v2-faq-preview-text">
            Consulta nuestras preguntas más comunes antes de contactarnos.
          </p>
          <button className="contact-v2-faq-preview-btn">
            <span>Ver Preguntas Frecuentes</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- ❓ PÁGINA DE FAQ (Preguntas Frecuentes) ---
export const FAQPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    { id: 'all', label: 'Todas', icon: 'all_inclusive' },
    { id: 'orders', label: 'Pedidos', icon: 'shopping_bag' },
    { id: 'payments', label: 'Pagos', icon: 'payments' },
    { id: 'apartados', label: 'Apartados', icon: 'inventory' },
    { id: 'shipping', label: 'Envíos', icon: 'local_shipping' },
  ];

  const faqs = [
    { 
      id: 1, 
      category: 'orders',
      q: "¿Cómo puedo realizar un pedido?", 
      a: "Puedes realizar pedidos a través de nuestro sitio web, por teléfono al +52 771 123 4567, o visitando nuestra boutique en Av. Revolución 123, Centro, Huejutla. Los pedidos en línea están disponibles 24/7." 
    },
    { 
      id: 2, 
      category: 'shipping',
      q: "¿Cuáles son los tiempos de envío?", 
      a: "Nuestros envíos estándar tardan de 3 a 5 días hábiles dentro de México. Para envíos exprés (1-2 días), contacta con nuestro equipo. Si vives en Huejutla, puedes recoger en tienda el mismo día sin costo adicional." 
    },
    { 
      id: 3, 
      category: 'apartados',
      q: "¿Cómo funcionan los apartados?", 
      a: "Puedes apartar cualquier prenda con solo el 20% de anticipo. Tienes hasta 30 días para liquidar el resto y llevarte tu ropa. Los apartados pueden renovarse por 15 días adicionales con un pequeño cargo." 
    },
    { 
      id: 4, 
      category: 'returns',
      q: "¿Aceptan cambios y devoluciones?", 
      a: "Aceptamos cambios por talla o defecto dentro de los primeros 7 días, siempre que la prenda tenga sus etiquetas originales y no haya sido usada. Las devoluciones se procesan en un plazo de 5-7 días hábiles." 
    },
    { 
      id: 5, 
      category: 'orders',
      q: "¿Puedo comprar en línea y recoger en tienda?", 
      a: "¡Sí! Al finalizar tu compra selecciona 'Recoger en Tienda' y no pagarás gastos de envío. Te notificaremos cuando tu pedido esté listo para recoger, generalmente en 1-2 horas hábiles." 
    },
    { 
      id: 6, 
      category: 'payments',
      q: "¿Qué métodos de pago aceptan?", 
      a: "Aceptamos tarjetas de crédito/débito (Visa, Mastercard, Amex), PayPal, transferencias bancarias, pago en efectivo en OXXO, y nuestro sistema de crédito de moda para clientes frecuentes." 
    },
    { 
      id: 7, 
      category: 'apartados',
      q: "¿Qué pasa si no liquido mi apartado a tiempo?", 
      a: "Si no liquidas tu apartado en el plazo establecido, el anticipo se convierte en crédito de compra para futuras compras. Los productos apartados se mantienen en inventario por 5 días adicionales antes de volver a estar disponibles." 
    },
    { 
      id: 8, 
      category: 'shipping',
      q: "¿Realizan envíos internacionales?", 
      a: "Actualmente solo realizamos envíos dentro de México. Para envíos a otros países, contáctanos directamente para cotizar opciones de envío especiales." 
    },
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.a.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-v2">
      {/* Hero Section */}
      <div className="faq-v2-hero">
        <div className="faq-v2-hero-content">
          <h1 className="faq-v2-title">Centro de Ayuda</h1>
          <p className="faq-v2-subtitle">
            Encuentra respuestas rápidas a tus preguntas más comunes sobre Moda Sarita
          </p>
          
          {/* Buscador */}
          <div className="faq-v2-search">
            <div className="faq-v2-search-container">
              <span className="material-symbols-outlined faq-v2-search-icon">search</span>
              <input
                type="text"
                placeholder="¿En qué podemos ayudarte? Busca por palabra clave..."
                className="faq-v2-search-input"
                value={searchTerm}
                onChange={handleSearch}
              />
              {searchTerm && (
                <button 
                  className="faq-v2-search-clear"
                  onClick={() => setSearchTerm('')}
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              )}
            </div>
            <p className="faq-v2-search-hint">
              Ejemplo: "apartados", "envíos", "devoluciones", "pagos"
            </p>
          </div>
        </div>
      </div>

      <div className="faq-v2-container">
        {/* Categorías */}
        <div className="faq-v2-categories">
          <h3 className="faq-v2-categories-title">Explora por Categoría</h3>
          <div className="faq-v2-categories-grid">
            {categories.map(category => (
              <button
                key={category.id}
                className={`faq-v2-category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="faq-v2-category-icon">
                  <span className="material-symbols-outlined">{category.icon}</span>
                </span>
                <span className="faq-v2-category-label">{category.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Resultados */}
        <div className="faq-v2-results">
          <div className="faq-v2-results-header">
            <h2 className="faq-v2-results-title">
              {searchTerm ? 'Resultados de búsqueda' : 'Preguntas Frecuentes'}
            </h2>
            <p className="faq-v2-results-count">
              {filteredFaqs.length} {filteredFaqs.length === 1 ? 'resultado' : 'resultados'} encontrados
            </p>
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="faq-v2-list">
              {filteredFaqs.map((faq, index) => (
                <div 
                  key={faq.id} 
                  className={`faq-v2-item ${openIndex === index ? 'open' : ''}`}
                >
                  <button 
                    className="faq-v2-question"
                    onClick={() => toggleQuestion(index)}
                  >
                    <div className="faq-v2-question-content">
                      <span className="faq-v2-question-number">0{index + 1}</span>
                      <span className="faq-v2-question-text">{faq.q}</span>
                    </div>
                    <span className="faq-v2-question-toggle">
                      <span className="material-symbols-outlined">
                        {openIndex === index ? 'remove' : 'add'}
                      </span>
                    </span>
                  </button>
                  
                  <div className="faq-v2-answer">
                    <div className="faq-v2-answer-content">
                      <p>{faq.a}</p>
                      <div className="faq-v2-answer-meta">
                        <span className="faq-v2-answer-category">
                          <span className="material-symbols-outlined">category</span>
                          {categories.find(c => c.id === faq.category)?.label}
                        </span>
                        <button className="faq-v2-answer-helpful">
                          <span className="material-symbols-outlined">thumb_up</span>
                          ¿Fue útil esta respuesta?
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="faq-v2-empty">
              <div className="faq-v2-empty-icon">
                <span className="material-symbols-outlined">search_off</span>
              </div>
              <h3 className="faq-v2-empty-title">No encontramos resultados</h3>
              <p className="faq-v2-empty-message">
                Lo sentimos, no encontramos respuestas para "{searchTerm}". 
                Intenta con otras palabras clave o contáctanos directamente.
              </p>
              <div className="faq-v2-empty-actions">
                <button 
                  className="faq-v2-empty-btn"
                  onClick={() => setSearchTerm('')}
                >
                  Ver todas las preguntas
                </button>
                <button className="faq-v2-empty-btn outline">
                  Contactar soporte
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Sección de Contacto */}
        <div className="faq-v2-contact-section">
          <div className="faq-v2-contact-content">
            <div className="faq-v2-contact-icon">
              <span className="material-symbols-outlined">support_agent</span>
            </div>
            <div className="faq-v2-contact-text">
              <h3 className="faq-v2-contact-title">¿No encontraste lo que buscabas?</h3>
              <p className="faq-v2-contact-description">
                Nuestro equipo de soporte está disponible para ayudarte con cualquier 
                consulta adicional que puedas tener.
              </p>
            </div>
            <button className="faq-v2-contact-btn">
              <span className="material-symbols-outlined">chat</span>
              Contactar Soporte
            </button>
          </div>
        </div>

        {/* Preguntas Populares */}
        <div className="faq-v2-popular">
          <h3 className="faq-v2-popular-title">Preguntas más populares</h3>
          <div className="faq-v2-popular-grid">
            {faqs.slice(0, 4).map(faq => (
              <button
                key={faq.id}
                className="faq-v2-popular-card"
                onClick={() => {
                  const index = faqs.findIndex(f => f.id === faq.id);
                  setOpenIndex(index);
                  setActiveCategory('all');
                  setSearchTerm('');
                }}
              >
                <span className="faq-v2-popular-icon">
                  <span className="material-symbols-outlined">help</span>
                </span>
                <h4 className="faq-v2-popular-question">{faq.q}</h4>
                <p className="faq-v2-popular-preview">
                  {faq.a.substring(0, 80)}...
                </p>
                <span className="faq-v2-popular-link">
                  Ver respuesta
                  <span className="material-symbols-outlined">arrow_forward</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 🔒 PÁGINA DE POLÍTICAS DE PRIVACIDAD ---
export const PrivacyPage: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div className="privacy-v2">
      {/* Hero Section */}
      <div className="privacy-v2-hero">
        <div className="privacy-v2-hero-content">
          <h1 className="privacy-v2-title">Política de Privacidad</h1>
          <p className="privacy-v2-subtitle">
            Comprometidos con la protección y transparencia en el manejo de tus datos
          </p>
          <div className="privacy-v2-meta">
            <span className="privacy-v2-meta-item">
              <span className="material-symbols-outlined">update</span>
              Última actualización: Octubre 2025
            </span>
            <span className="privacy-v2-meta-item">
              <span className="material-symbols-outlined">description</span>
              Versión 2.5
            </span>
            <span className="privacy-v2-meta-item">
              <span className="material-symbols-outlined">shield</span>
              Protección de datos garantizada
            </span>
          </div>
        </div>
      </div>

      <div className="privacy-v2-container">
        {/* Índice de Contenidos */}
        <aside className="privacy-v2-toc">
          <h3 className="privacy-v2-toc-title">Contenido</h3>
          <nav className="privacy-v2-toc-nav">
            {[
              { id: 'introduction', label: '1. Introducción', icon: 'info' },
              { id: 'data-collection', label: '2. Datos que Recopilamos', icon: 'database' },
              { id: 'data-use', label: '3. Uso de tus Datos', icon: 'settings' },
              { id: 'data-protection', label: '4. Protección de Datos', icon: 'shield' },
              { id: 'your-rights', label: '5. Tus Derechos', icon: 'gavel' },
              { id: 'cookies', label: '6. Política de Cookies', icon: 'cookie' },
              { id: 'changes', label: '7. Cambios a esta Política', icon: 'edit' },
              { id: 'contact', label: '8. Contacto', icon: 'mail' },
            ].map(item => (
              <a 
                key={item.id} 
                href={`#${item.id}`}
                className="privacy-v2-toc-link"
              >
                <span className="privacy-v2-toc-icon">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </span>
                {item.label}
              </a>
            ))}
          </nav>
          
          <div className="privacy-v2-toc-download">
            <button className="privacy-v2-download-btn">
              <span className="material-symbols-outlined">download</span>
              Descargar PDF
            </button>
          </div>
        </aside>

        {/* Contenido Principal */}
        <main className="privacy-v2-content">
          <div className="privacy-v2-section" id="introduction">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">01</span>
              <h2 className="privacy-v2-section-title">Introducción</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                En <strong>Moda Sarita</strong>, nos comprometemos profundamente con la protección 
                de tu información personal y privacidad. Esta Política de Privacidad describe 
                detalladamente cómo recopilamos, utilizamos, procesamos y protegemos tus datos 
                personales cuando utilizas nuestro sitio web, aplicaciones móviles y servicios 
                relacionados (colectivamente, los "Servicios").
              </p>
              <p>
                Al utilizar nuestros Servicios, aceptas las prácticas descritas en esta política. 
                Si no estás de acuerdo con alguno de los términos, por favor no utilices nuestros 
                Servicios.
              </p>
              <div className="privacy-v2-note">
                <span className="material-symbols-outlined">lightbulb</span>
                <p>
                  <strong>Nota importante:</strong> Esta política se aplica a todos los usuarios 
                  de Moda Sarita, incluyendo visitantes del sitio web, clientes, y suscriptores 
                  de nuestro boletín informativo.
                </p>
              </div>
            </div>
          </div>

          <div className="privacy-v2-section" id="data-collection">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">02</span>
              <h2 className="privacy-v2-section-title">Datos que Recopilamos</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                Recopilamos diferentes tipos de información para proporcionar y mejorar nuestros 
                Servicios. Esta información incluye:
              </p>
              
              <div className="privacy-v2-data-types">
                <div className="privacy-v2-data-type">
                  <div className="privacy-v2-data-type-icon">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div className="privacy-v2-data-type-content">
                    <h4>Información Personal</h4>
                    <ul className="privacy-v2-list">
                      <li>Nombre completo y datos de contacto</li>
                      <li>Dirección de correo electrónico</li>
                      <li>Número de teléfono</li>
                      <li>Dirección postal para envíos</li>
                      <li>Fecha de nacimiento (opcional)</li>
                    </ul>
                  </div>
                </div>
                
                <div className="privacy-v2-data-type">
                  <div className="privacy-v2-data-type-icon">
                    <span className="material-symbols-outlined">shopping_cart</span>
                  </div>
                  <div className="privacy-v2-data-type-content">
                    <h4>Información de Transacciones</h4>
                    <ul className="privacy-v2-list">
                      <li>Historial de compras y apartados</li>
                      <li>Datos de pago (procesados de forma segura)</li>
                      <li>Información de crédito de moda</li>
                      <li>Preferencias de productos</li>
                      <li>Comentarios y reseñas</li>
                    </ul>
                  </div>
                </div>
                
                <div className="privacy-v2-data-type">
                  <div className="privacy-v2-data-type-icon">
                    <span className="material-symbols-outlined">devices</span>
                  </div>
                  <div className="privacy-v2-data-type-content">
                    <h4>Datos Técnicos</h4>
                    <ul className="privacy-v2-list">
                      <li>Dirección IP y datos de ubicación</li>
                      <li>Información del dispositivo y navegador</li>
                      <li>Cookies y tecnologías similares</li>
                      <li>Datos de uso del sitio web</li>
                      <li>Registros del servidor</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="privacy-v2-section" id="data-use">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">03</span>
              <h2 className="privacy-v2-section-title">Uso de tus Datos</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                Utilizamos la información que recopilamos para los siguientes propósitos:
              </p>
              
              <div className="privacy-v2-purposes">
                <div className="privacy-v2-purpose-card">
                  <div className="privacy-v2-purpose-icon">
                    <span className="material-symbols-outlined">storefront</span>
                  </div>
                  <h4>Provisión de Servicios</h4>
                  <p>
                    Procesar pedidos, gestionar apartados, administrar tu cuenta y 
                    proporcionar soporte al cliente.
                  </p>
                </div>
                
                <div className="privacy-v2-purpose-card">
                  <div className="privacy-v2-purpose-icon">
                    <span className="material-symbols-outlined">trending_up</span>
                  </div>
                  <h4>Mejora Continua</h4>
                  <p>
                    Analizar el uso de nuestros Servicios para mejorar funcionalidades, 
                    personalizar experiencias y optimizar nuestro catálogo.
                  </p>
                </div>
                
                <div className="privacy-v2-purpose-card">
                  <div className="privacy-v2-purpose-icon">
                    <span className="material-symbols-outlined">campaign</span>
                  </div>
                  <h4>Comunicaciones</h4>
                  <p>
                    Enviar actualizaciones sobre pedidos, ofertas personalizadas 
                    (si has dado tu consentimiento) y contenido relevante.
                  </p>
                </div>
                
                <div className="privacy-v2-purpose-card">
                  <div className="privacy-v2-purpose-icon">
                    <span className="material-symbols-outlined">security</span>
                  </div>
                  <h4>Seguridad</h4>
                  <p>
                    Detectar y prevenir fraudes, proteger nuestros sistemas y 
                    garantizar la seguridad de tu información.
                  </p>
                </div>
              </div>
              
              <div className="privacy-v2-consent">
                <h4>Base Legal para el Procesamiento</h4>
                <p>
                  Procesamos tus datos personales en base a:
                </p>
                <ul className="privacy-v2-list">
                  <li><strong>Tu consentimiento</strong> explícito para ciertas actividades</li>
                  <li><strong>La ejecución de un contrato</strong> para proporcionarte nuestros Servicios</li>
                  <li><strong>Intereses legítimos</strong> para mejorar nuestros Servicios</li>
                  <li><strong>Cumplimiento de obligaciones legales</strong> aplicables</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="privacy-v2-section" id="data-protection">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">04</span>
              <h2 className="privacy-v2-section-title">Protección de Datos</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                Implementamos medidas técnicas y organizativas robustas para proteger 
                tu información personal contra acceso no autorizado, alteración, divulgación 
                o destrucción.
              </p>
              
              <div className="privacy-v2-security-measures">
                <div className="privacy-v2-security-measure">
                  <span className="material-symbols-outlined privacy-v2-security-icon">lock</span>
                  <div className="privacy-v2-security-content">
                    <h4>Encriptación de Datos</h4>
                    <p>
                      Utilizamos encriptación SSL/TLS de 256 bits para proteger 
                      la transmisión de datos sensibles.
                    </p>
                  </div>
                </div>
                
                <div className="privacy-v2-security-measure">
                  <span className="material-symbols-outlined privacy-v2-security-icon">admin_panel_settings</span>
                  <div className="privacy-v2-security-content">
                    <h4>Acceso Controlado</h4>
                    <p>
                      Limitamos el acceso a tu información personal solo al personal 
                      autorizado que necesita conocerla para fines comerciales legítimos.
                    </p>
                  </div>
                </div>
                
                <div className="privacy-v2-security-measure">
                  <span className="material-symbols-outlined privacy-v2-security-icon">update</span>
                  <div className="privacy-v2-security-content">
                    <h4>Monitoreo Continuo</h4>
                    <p>
                      Monitoreamos constantemente nuestros sistemas para detectar 
                      y responder a amenazas de seguridad.
                    </p>
                  </div>
                </div>
                
                <div className="privacy-v2-security-measure">
                  <span className="material-symbols-outlined privacy-v2-security-icon">backup</span>
                  <div className="privacy-v2-security-content">
                    <h4>Copias de Seguridad</h4>
                    <p>
                      Realizamos copias de seguridad regulares para garantizar la 
                      disponibilidad y recuperación de datos.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="privacy-v2-retention">
                <h4>Período de Retención</h4>
                <p>
                  Conservamos tu información personal únicamente durante el tiempo 
                  necesario para cumplir con los propósitos para los que fue recopilada, 
                  incluyendo para satisfacer cualquier requisito legal, contable o de 
                  informe.
                </p>
              </div>
            </div>
          </div>

          <div className="privacy-v2-section" id="your-rights">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">05</span>
              <h2 className="privacy-v2-section-title">Tus Derechos</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                Tienes derechos específicos respecto a tus datos personales. 
                Puedes ejercer estos derechos en cualquier momento:
              </p>
              
              <div className="privacy-v2-rights-grid">
                {[
                  {
                    icon: 'visibility',
                    title: 'Derecho de Acceso',
                    description: 'Solicitar copia de tus datos personales que poseemos.'
                  },
                  {
                    icon: 'edit',
                    title: 'Derecho de Rectificación',
                    description: 'Corregir información inexacta o incompleta.'
                  },
                  {
                    icon: 'delete',
                    title: 'Derecho al Olvido',
                    description: 'Solicitar eliminación de tus datos personales.'
                  },
                  {
                    icon: 'pause',
                    title: 'Derecho a Restringir',
                    description: 'Limitar el procesamiento de tus datos.'
                  },
                  {
                    icon: 'content_copy',
                    title: 'Derecho de Portabilidad',
                    description: 'Recibir tus datos en formato estructurado.'
                  },
                  {
                    icon: 'block',
                    title: 'Derecho de Oposición',
                    description: 'Oponerte al procesamiento de tus datos.'
                  },
                ].map((right, index) => (
                  <div key={index} className="privacy-v2-right-card">
                    <div className="privacy-v2-right-icon">
                      <span className="material-symbols-outlined">{right.icon}</span>
                    </div>
                    <h4 className="privacy-v2-right-title">{right.title}</h4>
                    <p className="privacy-v2-right-description">{right.description}</p>
                  </div>
                ))}
              </div>
              
              <div className="privacy-v2-exercise-rights">
                <h4>¿Cómo ejercer tus derechos?</h4>
                <p>
                  Para ejercer cualquiera de estos derechos, contacta a nuestro 
                  Oficial de Privacidad en <strong>privacidad@modasarita.com</strong>. 
                  Responderemos a tu solicitud dentro de los 30 días hábiles.
                </p>
              </div>
            </div>
          </div>

          {/* Sección de Cookies (abreviada) */}
          <div className="privacy-v2-section" id="cookies">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">06</span>
              <h2 className="privacy-v2-section-title">Política de Cookies</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                Utilizamos cookies y tecnologías similares para mejorar tu experiencia, 
                analizar el tráfico y personalizar contenido. Puedes gestionar tus 
                preferencias de cookies en cualquier momento desde la configuración 
                de tu navegador.
              </p>
            </div>
          </div>

          {/* Sección de Cambios (abreviada) */}
          <div className="privacy-v2-section" id="changes">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">07</span>
              <h2 className="privacy-v2-section-title">Cambios a esta Política</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                Podemos actualizar esta Política de Privacidad periódicamente. 
                Te notificaremos sobre cambios significativos publicando la nueva 
                política en nuestro sitio web y, cuando sea apropiado, a través 
                de otros canales de comunicación.
              </p>
            </div>
          </div>

          {/* Sección de Contacto */}
          <div className="privacy-v2-section" id="contact">
            <div className="privacy-v2-section-header">
              <span className="privacy-v2-section-number">08</span>
              <h2 className="privacy-v2-section-title">Contacto</h2>
            </div>
            <div className="privacy-v2-section-content">
              <p>
                Si tienes preguntas, comentarios o preocupaciones sobre esta 
                Política de Privacidad o el manejo de tus datos personales, 
                por favor contacta a nuestro Oficial de Privacidad:
              </p>
              
              <div className="privacy-v2-contact-info">
                <div className="privacy-v2-contact-item">
                  <span className="material-symbols-outlined">mail</span>
                  <div>
                    <strong>Correo Electrónico:</strong>
                    <p>privacidad@modasarita.com</p>
                  </div>
                </div>
                
                <div className="privacy-v2-contact-item">
                  <span className="material-symbols-outlined">location_on</span>
                  <div>
                    <strong>Dirección Postal:</strong>
                    <p>
                      Av. Revolución 123, Centro<br />
                      Huejutla, Hidalgo, México<br />
                      C.P. 43000
                    </p>
                  </div>
                </div>
                
                <div className="privacy-v2-contact-item">
                  <span className="material-symbols-outlined">call</span>
                  <div>
                    <strong>Teléfono:</strong>
                    <p>+52 771 123 4567</p>
                  </div>
                </div>
              </div>
              
              <div className="privacy-v2-effective-date">
                <p>
                  <strong>Fecha de entrada en vigor:</strong> 1 de octubre de 2025
                </p>
                <p>
                  © {currentYear} Moda Sarita. Todos los derechos reservados.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Botón Flotante para Acuerdo */}
      <div className="privacy-v2-floating">
        <button className="privacy-v2-floating-btn">
          <span className="material-symbols-outlined">thumb_up</span>
          Estoy de acuerdo con esta política
        </button>
      </div>
    </div>
  );
};