import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, Send, Mail, Phone, MapPin } from 'lucide-react';

// --- 📞 PÁGINA DE CONTACTO ---
export const ContactPage: React.FC = () => {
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
    // Aquí iría la lógica de envío real (Proceso 2.17 del documento)
    setSubmitted(true);
  };

  return (
    <div className="static-page-container">
      <div className="contact-header">
        <h1 className="page-title">Contáctanos</h1>
        <p className="page-subtitle">Estamos aquí para ayudarte con cualquier duda sobre tu estilo.</p>
      </div>

      <div className="contact-grid">
        {/* Información de Contacto */}
        <div className="contact-info-card">
          <h3>Información de la Boutique</h3>
          <div className="info-item">
            <MapPin className="info-icon" />
            <div>
              <p className="info-label">Dirección</p>
              <p>Av. Revolución 123, Centro, Huejutla, Hgo.</p>
            </div>
          </div>
          <div className="info-item">
            <Phone className="info-icon" />
            <div>
              <p className="info-label">Teléfono</p>
              <p>+52 771 123 4567</p>
            </div>
          </div>
          <div className="info-item">
            <Mail className="info-icon" />
            <div>
              <p className="info-label">Correo</p>
              <p>contacto@modasarita.com</p>
            </div>
          </div>
        </div>

        {/* Formulario (Proceso 2.17) */}
        <div className="contact-form-card">
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✨</div>
              <h3>¡Mensaje Enviado!</h3>
              <p>Gracias por escribirnos. Te responderemos muy pronto.</p>
              <button onClick={() => setSubmitted(false)} className="button button-outline">Enviar otro</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="input-group">
                  <label>Nombre completo *</label>
                  <input 
                    type="text" 
                    required 
                    className="input-field"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="input-group">
                  <label>Correo electrónico *</label>
                  <input 
                    type="email" 
                    required 
                    className="input-field"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="input-group">
                  <label>Teléfono (Opcional)</label>
                  <input 
                    type="tel" 
                    className="input-field"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="input-group">
                  <label>Asunto *</label>
                  <input 
                    type="text" 
                    required 
                    className="input-field"
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                  />
                </div>
                <div className="input-group full-width">
                  <label>Mensaje *</label>
                  <textarea 
                    rows={5} 
                    required 
                    className="input-field"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                
                {/* Placeholder de CAPTCHA (Requisito 2.17) */}
                <div className="captcha-placeholder full-width">
                  <input type="checkbox" required /> <span>No soy un robot</span>
                </div>

                <button type="submit" className="button button-primary full-width">
                  Enviar Mensaje <Send size={18} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// --- ❓ PÁGINA DE FAQ (Preguntas Frecuentes) ---
export const FAQPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Datos simulados basados en el negocio
  const faqs = [
    { q: "¿Cuáles son los tiempos de envío?", a: "Nuestros envíos estándar tardan de 3 a 5 días hábiles. Si vives en Huejutla, puedes recoger en tienda el mismo día." },
    { q: "¿Cómo funcionan los apartados?", a: "Puedes apartar cualquier prenda con el 20% de anticipo. Tienes hasta 30 días para liquidar el resto y llevarte tu ropa." },
    { q: "¿Aceptan devoluciones?", a: "Aceptamos cambios por talla o defecto dentro de los primeros 7 días, siempre que la prenda tenga sus etiquetas originales." },
    { q: "¿Puedo comprar en línea y recoger en tienda?", a: "¡Sí! Al finalizar tu compra selecciona 'Recoger en Tienda' y no pagarás gastos de envío." },
    { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos tarjetas de crédito/débito, PayPal, transferencias y pago en efectivo en OXXO." },
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="static-page-container">
      <div className="faq-header">
        <h1 className="page-title">Preguntas Frecuentes</h1>
        
        {/* Buscador (Requisito 2.16) */}
        <div className="faq-search-wrapper">
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Buscar una pregunta..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="faq-list">
        {filteredFaqs.map((faq, index) => (
          <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
            <button className="faq-question" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
              {faq.q}
              {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
            <div className="faq-answer">
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
        {filteredFaqs.length === 0 && (
          <p className="faq-empty">No encontramos resultados para tu búsqueda.</p>
        )}
      </div>
    </div>
  );
};

// --- 🔒 PÁGINA DE POLÍTICAS DE PRIVACIDAD ---
export const PrivacyPage: React.FC = () => {
  return (
    <div className="static-page-container">
      <div className="legal-document">
        <h1 className="page-title">Políticas de Privacidad</h1>
        <p className="legal-date">Última actualización: Octubre 2025</p>
        
        <section className="legal-section">
          <h2>1. Introducción</h2>
          <p>En <strong>Moda Sarita</strong>, nos comprometemos a proteger tu información personal. Este documento detalla cómo recopilamos, usamos y protegemos tus datos al utilizar nuestro sitio web y servicios (Proceso 2.15).</p>
        </section>

        <section className="legal-section">
          <h2>2. Información que recopilamos</h2>
          <p>Podemos recopilar la siguiente información:</p>
          <ul>
            <li>Nombre y datos de contacto (correo, teléfono).</li>
            <li>Información demográfica como código postal.</li>
            <li>Información pertinente para encuestas y ofertas.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. Uso de la información</h2>
          <p>Requerimos esta información para entender tus necesidades y brindarte un mejor servicio, y en particular por las siguientes razones:</p>
          <ul>
            <li>Mantenimiento de registros internos.</li>
            <li>Mejorar nuestros productos y servicios.</li>
            <li>Enviar correos promocionales sobre nuevos productos (si has aceptado recibirlos).</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>4. Seguridad</h2>
          <p>Estamos comprometidos a asegurar que tu información esté segura. Utilizamos procedimientos físicos, electrónicos y administrativos para salvaguardar la información que recopilamos en línea.</p>
        </section>
      </div>
    </div>
  );
};