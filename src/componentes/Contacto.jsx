import { useState } from 'react';
import classes from './Contacto.module.css';

export function Contacto() {
  const [mensajeEnviado, setMensajeEnviado] = useState(false);

  // Función para simular el envío del formulario
  const manejarEnvio = (e) => {
    e.preventDefault();
    setMensajeEnviado(true);
    setTimeout(() => setMensajeEnviado(false), 4000); // El aviso desaparece en 4 segundos
    e.target.reset(); // Limpia los campos
  };

  return (
    <div className={classes.contenedor}>
      
      {/* Encabezado */}
      <div className={classes.encabezado}>
        <span className={classes.subtitulo}>Ponte en contacto</span>
        <h1 className={classes.tituloPrincipal}>¿Tienes una pregunta?</h1>
        <p className={classes.textoEncabezado}>
          Nos encantaría escucharte. Ya sea para un pedido especial, mesas dulces o simplemente para saludarnos. Te responderemos súper rápido.
        </p>
      </div>

      {/* 4 Tarjetas de Información */}
      <div className={classes.grillaTarjetas}>
        <div className={classes.tarjetaInfo}>
          <span className={classes.iconoTarjeta}>📍</span>
          <h3 className={classes.tituloTarjeta}>Dirección</h3>
          <p className={classes.textoTarjeta}>Av. Santa Fe 1234<br/>Palermo, Buenos Aires</p>
        </div>
        <div className={classes.tarjetaInfo}>
          <span className={classes.iconoTarjeta}>📞</span>
          <h3 className={classes.tituloTarjeta}>Teléfono</h3>
          <p className={classes.textoTarjeta}>+54 9 11 3914-5267</p>
        </div>
        <div className={classes.tarjetaInfo}>
          <span className={classes.iconoTarjeta}>✉️</span>
          <h3 className={classes.tituloTarjeta}>Email</h3>
          <p className={classes.textoTarjeta}>hola@mundodulcero.com</p>
        </div>
        <div className={classes.tarjetaInfo}>
          <span className={classes.iconoTarjeta}>🕒</span>
          <h3 className={classes.tituloTarjeta}>Horarios</h3>
          <p className={classes.textoTarjeta}>Lun - Sáb: 10:00 - 20:00<br/>Dom: Cerrado (¡Horneando!)</p>
        </div>
      </div>

      {/* Mapa Embebido de Google Maps */}
      <div className={classes.mapaContenedor}>
        <iframe 
          title="Mapa de Mundo Dulcero"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26274.673898877565!2d-58.44101915!3d-34.588035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb59c771eb933%3A0x6b3113b28b53af48!2sPalermo%2C%20Cdad.%20Aut%C3%B3noma%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Formulario de Contacto */}
      <div className={classes.formularioContenedor}>
        <h2 className={classes.tituloFormulario}><span>💬</span> Envíanos un mensaje</h2>
        
        {mensajeEnviado ? (
          <div style={{ background: '#d4edda', color: '#155724', padding: '1rem', borderRadius: '8px', textAlign: 'center', marginBottom: '2rem' }}>
            ¡Gracias por escribirnos! Hemos recibido tu mensaje y te contactaremos muy pronto. 🧁
          </div>
        ) : (
          <form onSubmit={manejarEnvio}>
            <div className={classes.grupoInputs}>
              <input type="text" placeholder="Tu nombre" required className={classes.inputControl} />
              <input type="email" placeholder="Tu email" required className={classes.inputControl} />
            </div>
            <input type="tel" placeholder="Tu teléfono (opcional)" className={classes.inputControl} style={{ marginBottom: '1.5rem' }} />
            
            <textarea placeholder="¿En qué podemos ayudarte? Cuéntanos los detalles..." required className={classes.textareaControl}></textarea>
            
            <button type="submit" className={classes.btnEnviar}>
              Enviar Mensaje 🚀
            </button>
          </form>
        )}
      </div>

    </div>
  );
}