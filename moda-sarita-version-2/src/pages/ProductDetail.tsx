// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// export const ProductDetailV2: React.FC = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="product-detail-v2">
//       <button onClick={() => navigate('/catalog')} className="product-detail-v2-back">
//         <span className="material-symbols-outlined">arrow_back</span>
//         Volver al catálogo
//       </button>

//       <div className="product-detail-v2-content">
//         <div className="product-detail-v2-gallery">
//           <div className="product-detail-v2-main-image">
//             <img src="https://loremflickr.com/600/800/blusa,fashion/all" alt="Producto principal" />
//           </div>
//           <div className="product-detail-v2-thumbnails">
//             {[1, 2, 3, 4].map(i => (
//               <button key={i} className="product-detail-v2-thumbnail">
//                 <img 
//                   src={`https://loremflickr.com/150/200/blusa,fashion/all?random=${i}`} 
//                   alt={`Vista ${i}`}
//                 />
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="product-detail-v2-info">
//           <span className="product-detail-v2-badge">NUEVO</span>
//           <h1 className="product-detail-v2-title">Blusa Elegante de Seda</h1>
          
//           <div className="product-detail-v2-rating">
//             <div className="product-detail-v2-stars">
//               <span className="material-symbols-outlined">star</span>
//               <span className="material-symbols-outlined">star</span>
//               <span className="material-symbols-outlined">star</span>
//               <span className="material-symbols-outlined">star</span>
//               <span className="material-symbols-outlined">star_half</span>
//             </div>
//             <span className="product-detail-v2-rating-count">(24 reseñas)</span>
//           </div>

//           <p className="product-detail-v2-price">$450.00</p>
          
//           <p className="product-detail-v2-description">
//             Una prenda esencial para tu guardarropa. Confeccionada con seda sintética de alta calidad, 
//             esta blusa ofrece un tacto suave y una caída elegante. Perfecta para ocasiones especiales.
//           </p>

//           <div className="product-detail-v2-options">
//             <div className="product-detail-v2-option-group">
//               <h3 className="product-detail-v2-option-title">Talla</h3>
//               <div className="product-detail-v2-sizes">
//                 {['CH', 'M', 'G', 'XG'].map(size => (
//                   <button key={size} className="product-detail-v2-size">
//                     {size}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="product-detail-v2-option-group">
//               <h3 className="product-detail-v2-option-title">Color</h3>
//               <div className="product-detail-v2-colors">
//                 {['#F7D5E9', '#5C4B57', '#EC1380'].map(color => (
//                   <button 
//                     key={color} 
//                     className="product-detail-v2-color" 
//                     style={{ backgroundColor: color }}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="product-detail-v2-actions">
//             <div className="product-detail-v2-quantity">
//               <button className="product-detail-v2-quantity-btn">
//                 <span className="material-symbols-outlined">remove</span>
//               </button>
//               <span className="product-detail-v2-quantity-value">1</span>
//               <button className="product-detail-v2-quantity-btn">
//                 <span className="material-symbols-outlined">add</span>
//               </button>
//             </div>
            
//             <button className="product-detail-v2-cart-btn">
//               <span className="material-symbols-outlined">shopping_cart</span>
//               Añadir al Carrito
//             </button>
            
//             <button className="product-detail-v2-wishlist-btn">
//               <span className="material-symbols-outlined">favorite</span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const ProductDetailV2: React.FC = () => {
  const navigate = useNavigate();
  
  // 1. IMAGEN DEL PRODUCTO (Asegúrate de tener 'vestido-amarillo.jpg' en tu carpeta public)
  const [selectedImage, setSelectedImage] = useState('/vestido-amarillo.jpg'); 

  // 2. IMAGEN DEL QR (Asegúrate de tener tu imagen de QR en la carpeta public)
  // Cambia 'mi-qr-ar.png' por el nombre real de tu archivo de imagen del QR
  const qrCodeImage = "/vestido-qr.jpg"; 

  return (
    <div className="product-detail-v2">
      <button onClick={() => navigate('/catalog')} className="product-detail-v2-back">
        <span className="material-symbols-outlined">arrow_back</span>
        Volver al catálogo
      </button>

      <div className="product-detail-v2-content">
        {/* --- GALERÍA --- */}
        <div className="product-detail-v2-gallery">
          <div className="product-detail-v2-main-image">
            <img src={selectedImage} alt="Vestido Amarillo AR" />
          </div>
        </div>

        {/* --- INFORMACIÓN --- */}
        <div className="product-detail-v2-info">
          <span className="product-detail-v2-badge">NUEVO</span>
          <h1 className="product-detail-v2-title">Vestido Cruzado Amarillo Pastel</h1>
          
          <div className="product-detail-v2-rating">
            <div className="product-detail-v2-stars">
              <span className="material-symbols-outlined">star</span>
              <span className="material-symbols-outlined">star</span>
              <span className="material-symbols-outlined">star</span>
              <span className="material-symbols-outlined">star</span>
              <span className="material-symbols-outlined">star</span>
            </div>
            <span className="product-detail-v2-rating-count">(12 reseñas)</span>
          </div>

          <p className="product-detail-v2-price">$850.00</p>
          
          <p className="product-detail-v2-description">
            Luce espectacular con este vestido cruzado de tono amarillo suave. 
            Diseño de manga larga con detalles fruncidos y cinturón ajustable 
            que resalta tu figura. Ideal para eventos de día y cócteles.
          </p>

          {/* --- SECCIÓN AR / QR ACTUALIZADA --- */}
          <div className="product-detail-v2-ar-section" style={arSectionStyle}>
            <div className="ar-qr-container">
              {/* Aquí cargamos tu imagen local del QR */}
              <img 
                src={qrCodeImage} 
                alt="Escanea para AR" 
                style={{ width: '100px', borderRadius: '8px', display: 'block' }} 
              />
            </div>
            <div className="ar-text-content">
              <h3 style={{ margin: '0 0 5px 0', color: '#333', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span className="material-symbols-outlined">view_in_ar</span>
                Pruébatelo en AR
              </h3>
              <p style={{ fontSize: '0.9rem', margin: 0, color: '#666' }}>
                Escanea este código con tu celular para ver cómo te queda este vestido usando Realidad Aumentada.
              </p>
            </div>
          </div>

          <div className="product-detail-v2-options">
            <div className="product-detail-v2-option-group">
              <h3 className="product-detail-v2-option-title">Talla</h3>
              <div className="product-detail-v2-sizes">
                {['CH', 'M', 'G'].map(size => (
                  <button key={size} className="product-detail-v2-size">
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="product-detail-v2-actions">
            <div className="product-detail-v2-quantity">
              <button className="product-detail-v2-quantity-btn">
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="product-detail-v2-quantity-value">1</span>
              <button className="product-detail-v2-quantity-btn">
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
            
            <button className="product-detail-v2-cart-btn">
              <span className="material-symbols-outlined">shopping_cart</span>
              Añadir al Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Estilos de la sección AR
const arSectionStyle: React.CSSProperties = {
  marginTop: '1.5rem',
  marginBottom: '1.5rem',
  padding: '1rem',
  backgroundColor: '#f8f9fa',
  border: '2px dashed #ccc',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  gap: '1.5rem',
};