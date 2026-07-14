import classes from './Nosotros.module.css';
// 1. Importamos la imagen del pastel desde tu carpeta assets
import pastelImg from '../assets/pastel.png';

export function Nosotros() {
  
  // Configuración de enlaces directos
  const numeroWhatsApp = "5491139145267"; 
  const mensajePredeterminado = encodeURIComponent("¡Hola! Vengo desde la página web y tengo una consulta sobre los postres. 🍰");
  const enlaceWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajePredeterminado}`;
  
  // Tu link personalizado de Instagram incluido perfectamente
  const enlaceInstagram = "https://www.instagram.com/mundodulceero/";

  return (
    <div className={classes.contenedor}>
      
      {/* Encabezado Principal */}
      <div className={classes.encabezado}>
        
        {/* 2. Colocamos la imagen del pastel justo arriba del título */}
        <img 
          src={pastelImg} 
          alt="Porción de pastel con frambuesas" 
          className={classes.imagenTop} 
        />

        <h1 className={classes.tituloPrincipal}>¡Bienvenidos a Mundo Dulcero! 🍰</h1>
        <p className={classes.subtituloPrincipal}>
          Somos unos apasionados por la repostería artesanal. Creemos que cada celebración, grande o pequeña, merece ser acompañada por un sabor inolvidable.
        </p>
      </div>

      {/* Sección de Historia y Misión */}
      <div className={classes.tarjetasContenedor}>
        
        {/* Tarjeta: Nuestra Historia */}
        <div className={classes.tarjeta}>
          <h2 className={classes.tarjetaTitulo}>Nuestra Historia 📖</h2>
          <p className={classes.tarjetaTexto}>
            Mundo Dulcero nació en la cocina de nuestra casa, probando recetas familiares y buscando el equilibrio perfecto entre sabor y textura. Lo que empezó como un hobby horneando para amigos, hoy es un proyecto hermoso dedicado a llevar alegría a tu mesa a través de nuestros postres.
          </p>
        </div>

        {/* Tarjeta: Nuestra Misión */}
        <div className={classes.tarjeta}>
          <h2 className={classes.tarjetaTitulo}>Nuestra Misión 🎯</h2>
          <p className={classes.tarjetaTexto}>
            Nuestro objetivo es simple: endulzar tu día. Utilizamos ingredientes de la más alta calidad, sin conservantes artificiales, preparando cada torta y cada roll de canela con el mismo amor y dedicación que le pondríamos si fuera para nuestra propia familia.
          </p>
        </div>

      </div>

      {/* Sección: Tarjetas de Instagram y WhatsApp */}
      <div className={classes.seccionRedes}>
        <h3 className={classes.tituloRedes}>¡Conéctate con Nosotros! ✨</h3>
        
        <div className={classes.tarjetasRedesContenedor}>
          
          {/* Tarjeta de WhatsApp */}
          <div className={`${classes.tarjetaRed} ${classes.tarjetaWhatsApp}`}>
            <span className={classes.iconoRed}>💬</span>
            <h4 className={classes.tituloWhatsApp}>Consultas por WhatsApp</h4>
            <p className={classes.textoRed}>
              ¿Tienes dudas con un pedido o buscas un diseño personalizado? Escríbenos directamente.
            </p>
            <a 
              href={enlaceWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className={`${classes.btnRed} ${classes.btnWhatsApp}`}
            >
              Chatear ahora
            </a>
          </div>

          {/* Tarjeta de Instagram */}
          <div className={`${classes.tarjetaRed} ${classes.tarjetaStrawberry || classes.tarjetaInstagram}`}>
            <span className={classes.iconoRed}>📸</span>
            <h4 className={classes.tituloInstagram}>Síguenos en Instagram</h4>
            <p className={classes.textoRed}>
              Mira el día a día en nuestro taller, los nuevos lanzamientos y los sorteos que hacemos.
            </p>
            <a 
              href={enlaceInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`${classes.btnRed} ${classes.btnInstagram}`}
            >
              @mundodulceero
            </a>
          </div>

        </div>
      </div>

      {/* Sección de Valores */}
      <div className={classes.seccionValores}>
        <h3 className={classes.tituloValores}>¿Por qué elegirnos?</h3>
        <div className={classes.valoresContenedor}>
          <div className={classes.valorItem}>
            <span className={classes.valorIcono}>✨</span>
            <h4 className={classes.valorTitulo}>Calidad Premium</h4>
            <p className={classes.valorTexto}>Ingredientes frescos diarios.</p>
          </div>
          <div className={classes.valorItem}>
            <span className={classes.valorIcono}>👩‍🍳</span>
            <h4 className={classes.valorTitulo}>100% Artesanal</h4>
            <p className={classes.valorTexto}>Hecho a mano con amor.</p>
          </div>
          <div className={classes.valorItem}>
            <span className={classes.valorIcono}>🚚</span>
            <h4 className={classes.valorTitulo}>Pedidos Fáciles</h4>
            <p className={classes.valorTexto}>Directo a nuestro WhatsApp.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Nosotros;