import type { Metadata } from 'next'
import Image from 'next/image'
import DynamicTags from './components/DynamicTags'
import WhatsAppButton from './components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Home - Curandero Ovidio - Amarres de Amor, Brujería de Pareja, Endulzamientos y Hechizos Fuertes',
  description: 'Soy un curandero altamente experimentado y con una gran reputación en el mundo de la brujería. Me he dedicado a estudiar y practicar la brujería durante más',
  openGraph: {
    title: 'Home - Curandero Ovidio - Amarres de Amor, Brujería de Pareja, Endulzamientos y Hechizos Fuertes',
    description: 'Soy un curandero altamente experimentado y con una gran reputación en el mundo de la brujería. Me he dedicado a estudiar y practicar la brujería durante más',
    type: 'website',
    locale: 'es_ES',
    siteName: 'Brujo Ovidio - Amarres de Amor, Brujería de Pareja, Endulzamientos y Hechizos Fuertes',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Home() {
  const whatsappUrl = "https://wa.me/+14784424393?text=ayuda%20con%20el%20maestro%20en%20consulta%20gratis"
  
  return (
    <div className="min-h-screen relative">
      {/* Header */}
      <header className="site-header">
        <div className="site-branding">
          <Image 
            src="https://brujo.net/curanderos/wp-content/uploads/2022/12/cropped-MAESTRO.png" 
            alt="Curandero Ovidio" 
            width={200} 
            height={100}
            className="custom-logo"
            priority
          />
        </div>
      </header>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* Main Content */}
      <main id="main" className="site-main relative z-10">

        {/* Imagen de Consultas */}
        <section className="elementor-section">
          <div className="elementor-container justify-center">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block max-w-md mx-auto">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/12/consultas-brujos_11zon-1.jpg" 
                alt="Consultas de Brujería" 
                width={716} 
                height={977}
                className="cursor-pointer hover:scale-105 transition-transform w-full h-auto rounded-lg"
              />
            </a>
          </div>
        </section>

        {/* Título Principal */}
        <section className="elementor-section">
          <div className="elementor-container">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-6 md:mb-8 px-4">Curandero Ovidio</h2>
          </div>
        </section>

        {/* Texto de Introducción */}
        <section className="elementor-section">
          <div className="elementor-container px-4 max-w-4xl mx-auto">
            <div className="text-xl md:text-2xl leading-relaxed space-y-4 md:space-y-5 text-center" style={{color: '#c0c0c0'}}>
              <p>Soy un curandero altamente experimentado y con una gran reputación en el mundo de la brujería. Me he dedicado a estudiar y practicar la brujería durante más de 20 años, y he ayudado a cientos de personas a conseguir lo que desean en el ámbito amoroso, personal y profesional.</p>
              <p>Soy especialista en el uso de velas y hierbas mágicas para potenciar mis hechizos y conjuros, y también me especializo en la realización de rituales y ceremonias para atraer el amor, la pasión y la felicidad. Además, también ofrezco servicios de limpieza espiritual y desatado de entidades negativas para ayudar a mis clientes a liberarse de cualquier negatividad en sus vidas.</p>
            </div>
          </div>
        </section>

        {/* Video del Altar del Maestro */}
        <section className="elementor-section py-8 md:py-12">
          <div className="elementor-container text-center mb-6 md:mb-8 px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4" style={{color: '#d4af37'}}>Altar del Maestro Rubén</h2>
            <p className="text-sm sm:text-base md:text-lg mb-6 md:mb-8" style={{color: '#c0c0c0'}}>Conoce el altar sagrado donde se realizan los poderosos rituales</p>
          </div>
          <div className="max-w-md mx-auto px-4">
            <div className="relative rounded-lg md:rounded-xl overflow-hidden shadow-2xl" style={{boxShadow: '0 0 40px rgba(212, 175, 55, 0.5)', border: '3px solid #d4af37'}}>
              <video 
                controls 
                className="w-full h-auto"
                style={{aspectRatio: '9/16', objectFit: 'cover'}}
                preload="metadata"
              >
                <source src="https://brujosmaestroruben.curanderos.top/videos/primer_video_ruben.mp4" type="video/mp4" />
                Tu navegador no soporta la reproducción de videos.
              </video>
            </div>
          </div>
        </section>

        {/* Continuación del texto de introducción */}
        <section className="elementor-section">
          <div className="elementor-container px-4 max-w-4xl mx-auto">
            <div className="text-xl md:text-2xl leading-relaxed space-y-4 md:space-y-5 text-center" style={{color: '#c0c0c0'}}>
              <p>Mis clientes me han elogiado por mi habilidad para ayudarles a conseguir sus objetivos y resolver sus problemas. He recibido numerosos testimonios de personas que han experimentado una mejora significativa en sus vidas después de utilizar mis servicios de brujería. Si estás interesado en mis servicios, no dudes en contactarme para obtener más información y para ver cómo puedo ayudarte. ¡Estoy deseando ayudarte a alcanzar la felicidad y el éxito en todos los ámbitos de tu vida!</p>
            </div>

            {/* Dynamic Tags */}
            <DynamicTags />
          </div>
        </section>

        {/* Imagen de WhatsApp */}
        <section className="elementor-section">
          <div className="elementor-container justify-center">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block max-w-lg mx-auto">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/12/WHATSAPP.jpg" 
                alt="WhatsApp" 
                width={900} 
                height={900}
                className="mystical-image mystical-float cursor-pointer hover:scale-105 transition-transform w-full h-auto"
              />
            </a>
          </div>
        </section>

        {/* Sección con fondo de imagen y botón */}
        <section className="elementor-section py-8 md:py-12 lg:py-16 rounded-lg md:rounded-xl" style={{background: 'linear-gradient(135deg, rgba(30, 30, 30, 0.9), rgba(10, 10, 10, 0.9))', border: '1px solid rgba(212, 175, 55, 0.2)'}}>
          <div className="elementor-container text-center px-4">
            <p className="text-xl sm:text-2xl md:text-3xl mb-6 md:mb-8 max-w-3xl mx-auto" style={{color: '#c0c0c0'}}>
              Maestro santero y curandero con más de 25 años de experiencia ayudando a cientos de personas en el área del esoterismo. <strong style={{color: '#d4af37'}}>Brujo experto</strong> en los diferentes tipos de magia como la negra, blanca y roja. Llame ya para ayudarle.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="elementor-button">
              <span className="elementor-button-icon">📱</span>
              <span className="elementor-button-text">Consultar Gratis</span>
            </a>
          </div>
        </section>

        {/* Texto Descriptivo */}
        <section className="elementor-section">
          <div className="elementor-container px-4 max-w-4xl mx-auto">
            <div className="text-xl md:text-2xl leading-relaxed space-y-4 md:space-y-5 text-center" style={{color: '#c0c0c0'}}>
              <p>Si estás buscando soluciones mágicas para tus problemas amorosos, ¡has venido al lugar correcto! Soy un experto en brujería, amarres de amor, magia negra y hechicería, y <b>puedo ayudarte a conseguir lo que deseas</b>.</p>
              <p>Con mis poderosos hechizos y conjuros, puedo ayudarte a atraer al amor de tu vida, a fortalecer tu relación actual o a recuperar a tu ex pareja. También puedo ayudarte a <b>eliminar cualquier obstáculo que se interponga en tu camino hacia el amor y la felicidad</b>.</p>
              <p>Si estás sufriendo por una rival en el amor, una infidelidad o cualquier otro problema, no dudes en contactarme. Con mis conocimientos mágicos, encontraré la solución perfecta para ti.</p>
              <p>Además, también ofrezco servicios de magia negra y hechicería para ayudarte a resolver problemas en tu vida personal, en el trabajo o en cualquier otra área. Si deseas atraer la buena suerte, alejar a personas tóxicas de tu vida o simplemente mejorar tu situación general, estoy aquí para ayudarte.</p>
              <p>No dudes en contactarme para más información sobre mis servicios y cómo puedo ayudarte. Juntos, encontraremos la solución mágica que necesitas para alcanzar la felicidad y el éxito en todos los ámbitos de tu vida. ¡Te espero!</p>
            </div>
          </div>
        </section>

        {/* Divider con ícono */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Sección de Servicios - 4 columnas */}
        <section className="elementor-section homepage-features">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Amarres de Pareja */}
            <div className="elementor-column">
              <figure className="wp-caption">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/brujo-magia-negra-blanca1.jpeg" 
                alt="Amarres de Pareja" 
                width={1156} 
                height={867}
                className="mystical-image w-full h-auto"
              />
                </a>
                <figcaption className="widget-image-caption">
                  <strong>Amarres de Pareja</strong>
                  <em>Consultas $0</em>
                  <span>Más información</span>
                  <span>Un amarre de pareja es un ritual o ceremonia realizada con el propósito de fortalecer el amor y la unión entre dos personas que están en una relación romántica. Estos rituales suelen implicar el uso de velas, incienso, y otros elementos simbólicos, y pueden ser realizados por un practicante de la brujería o de la magia.</span>
                </figcaption>
              </figure>
            </div>

            {/* Magia Negra */}
            <div className="elementor-column">
              <figure className="wp-caption">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/brujo-magia-negra-blanca4.jpeg" 
                alt="Magia Negra" 
                width={850} 
                height={1062}
                className="mystical-image w-full h-auto"
              />
                </a>
                <figcaption className="widget-image-caption">
                  <strong>Magia Negra</strong>
                  <em>Consultas $0</em>
                  <span>Más información</span>
                  <span>La magia negra es una forma de magia que se considera dañina o perjudicial, y que se utiliza con el propósito de causar daño a otras personas o a sí mismo. La magia negra es muy diferente de otras formas de magia, ya que se basa en el uso de fuerzas oscuras y malevolentes, y puede incluir rituales que implican el sacrificio de animales o incluso de seres humanos.</span>
                </figcaption>
              </figure>
            </div>

            {/* Magia Blanca */}
            <div className="elementor-column">
              <figure className="wp-caption">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/12/magia-blanca-e1670941353213.webp" 
                alt="Magia Blanca" 
                width={678} 
                height={720}
                className="mystical-image w-full h-auto"
              />
                </a>
                <figcaption className="widget-image-caption">
                  <strong>Magia Blanca</strong>
                  <em>Consultas $0</em>
                  <span>Más información</span>
                  <span>La magia blanca es un tipo de magia que se enfoca en el bienestar y la protección. A menudo se utiliza para ayudar a las personas a superar obstáculos, a manifestar sus deseos y a atraer la buena fortuna. La magia blanca se considera positiva y se basa en el amor, la luz y la energía pura.</span>
                </figcaption>
              </figure>
            </div>

            {/* Magia Roja */}
            <div className="elementor-column">
              <figure className="wp-caption">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/brujo-magia-negra-blanca2.jpeg" 
                alt="Magia Roja" 
                width={1156} 
                height={867}
                className="mystical-image w-full h-auto"
              />
                </a>
                <figcaption className="widget-image-caption">
                  <strong>Magia Roja</strong>
                  <em>Consultas $0</em>
                  <span>Más información</span>
                  <span>La magia roja es un tipo de magia que se enfoca en la energía sexual y la manifestación de deseos. A menudo se relaciona con el amor, la pasión y el deseo sexual. Se dice que se puede utilizar para atraer a una persona o para ayudar en el crecimiento personal y la realización de metas.</span>
                </figcaption>
              </figure>
            </div>

          </div>
        </section>

        {/* Segunda fila de servicios - 3 columnas */}
        <section className="elementor-section homepage-features mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Endulzamientos */}
            <div className="elementor-column">
              <figure className="wp-caption">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/04/D_NQ_NP_798167-MLA45631373662_042021-O.jpg" 
                alt="Endulzamientos" 
                width={499} 
                height={377}
                className="mystical-image w-full h-auto"
              />
                </a>
                <figcaption className="widget-image-caption">
                  <strong>Endulzamientos</strong>
                  <em>Consultas $0</em>
                  <span>Más información</span>
                  <span>Un endulzamiento de amor es un hechizo o ritual que se realiza con el objetivo de atraer el amor y mejorar las relaciones románticas. A menudo se utilizan ingredientes como miel, canela o azúcar para simbolizar la dulzura y el amor, y se pueden incorporar elementos como velas rojas o fotografías de la persona deseada en el ritual.</span>
                </figcaption>
              </figure>
            </div>

            {/* Limpias Espirituales */}
            <div className="elementor-column">
              <figure className="wp-caption">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/04/YINVQFF2RFCZZMQJEDAQNT67GM.jpg" 
                alt="Limpias Espirituales" 
                width={1024} 
                height={768}
                className="mystical-image w-full h-auto"
              />
                </a>
                <figcaption className="widget-image-caption">
                  <strong>Limpias Espirituales</strong>
                  <em>Consultas $0</em>
                  <span>Más información</span>
                  <span>Las limpiezas espirituales son rituales que se realizan con el objetivo de liberar la energía negativa y las influencias malignas que pueden estar afectando a una persona, un lugar o un objeto. Las limpiezas pueden ser realizadas por una persona con habilidades espirituales o por uno mismo, y pueden incluir el uso de herramientas como sal, agua, incienso o cristales para purificar la energía.</span>
                </figcaption>
              </figure>
            </div>

            {/* Alejamientos */}
            <div className="elementor-column">
              <figure className="wp-caption">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/04/234582799_111656791218969_5841713078321708728_n-1.jpg" 
                alt="Alejamientos" 
                width={1125} 
                height={1125}
                className="mystical-image w-full h-auto"
              />
                </a>
                <figcaption className="widget-image-caption">
                  <strong>Alejamientos</strong>
                  <em>Consultas $0</em>
                  <span>Más información</span>
                  <span>Un alejamiento de pareja es un hechizo o ritual que se realiza con el objetivo de separar a dos personas que están en una relación amorosa. A menudo se utiliza cuando una de las personas quiere terminar la relación o cuando se desea evitar que la pareja se reúna.</span>
                </figcaption>
              </figure>
            </div>

          </div>
        </section>

        {/* Texto sobre amarres */}
        <section className="elementor-section bg-gradient-to-r from-purple-900/50 to-indigo-900/50 py-8 md:py-12 rounded-lg md:rounded-xl">
          <div className="elementor-container px-4">
            <p className="text-xl sm:text-2xl md:text-2xl text-center leading-relaxed" style={{color: '#c0c0c0'}}>
              Los poderosos amarres del maestro Ovidio, son debidamente analizados con una consulta previa, para así determinar qué tipo de amarre es y tener plena seguridad y certeza del buen desarrollo del proceso a realizar. Lo importante para el trabajo, es una buena canalización de energía y el convencimiento de que esa persona a la que lanzamos el amarre es la persona con la que quieres pasar el resto de tu vida.
            </p>
          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Más información */}
        <section className="elementor-section">
          <div className="elementor-container px-4 max-w-4xl mx-auto">
            <div className="text-xl md:text-2xl leading-relaxed space-y-4 md:space-y-5 text-center" style={{color: '#c0c0c0'}}>
              <p>Además de ofrecer servicios de brujería y amarres de amor, también me especializo en el uso de velas y hierbas mágicas para potenciar mis hechizos y conjuros. Puedo ayudarte a atraer el amor y la pasión mediante el uso de velas rojas y rosas, o a fortalecer la conexión entre dos personas mediante el uso de velas de color verde o marrón.</p>
              <p>También puedo utilizar hierbas mágicas como la lavanda, el romero o la manzanilla para crear un ambiente propicio para el amor y la felicidad en tu vida. Además, también puedo ayudarte a limpiar tu hogar y tu aura de cualquier negatividad mediante el uso de hierbas y sales especiales.</p>
              <p>Ofrezco una <b>garantía de satisfacción en todos mis servicios</b>. Si no estás completamente satisfecho con los resultados, puedes ponerte en contacto conmigo y trabajaremos juntos para encontrar una solución adecuada. También <b>me aseguro de mantener la privacidad y la seguridad de todos mis clientes</b>, para que puedas confiar en mí plenamente.</p>
            </div>
          </div>
        </section>

        {/* Imagen de Consultas Gratis */}
        <section className="elementor-section bg-gradient-to-r from-purple-900/50 to-indigo-900/50 py-8 md:py-12 rounded-lg md:rounded-xl">
          <div className="elementor-container justify-center px-4">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block max-w-md mx-auto">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/consultas-gratis-brujeria.jpeg" 
                alt="Consultas Gratis" 
                width={548} 
                height={650}
                className="cursor-pointer hover:scale-105 transition-transform rounded-lg md:rounded-xl w-full h-auto"
              />
            </a>
          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Sección Consultas Gratis con imagen del brujo */}
        <section className="elementor-section bg-purple-900/30 py-8 md:py-12 lg:py-16 rounded-lg md:rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center max-w-6xl mx-auto px-4">
            <div className="text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">¡Consultas Gratis!</h3>
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8">
                No pierda la oportunidad, consulte al curandero Ovidio <strong>gratis</strong> para hacer todo tipo de trabajos espirituales. Hacemos magia negra, blanca o roja. Brujo Experto en Alta magia.
              </h2>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="elementor-button">
                <span className="elementor-button-icon">📱</span>
                <span className="elementor-button-text">Consultar Gratis</span>
              </a>
            </div>
            <div className="flex justify-center">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/brujo-genaro.png" 
                alt="Brujo Genaro" 
                width={1019} 
                height={915}
                className="mystical-image mystical-float max-w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Mensaje de motivación */}
        <section className="elementor-section bg-gradient-to-r from-indigo-900 to-purple-900 py-8 md:py-12 rounded-lg md:rounded-xl">
          <div className="elementor-container text-center px-4">
            <p className="text-xl sm:text-2xl md:text-3xl leading-relaxed" style={{color: '#c0c0c0'}}>
              Si estas atravesando por un mal momento en tu relación y no sabes que hacer, <strong>NO LO PIENSES MÁS</strong> debes tomar las riendas y poner todo en su lugar.
            </p>
            <p className="text-lg sm:text-xl md:text-2xl mt-3 md:mt-4" style={{color: '#c0c0c0'}}>
              Deseo conocer tu caso, seguro que tengo la solución para que seas feliz con quien deseas estar.
            </p>
          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Sección de Garantías - 3 columnas */}
        <section className="elementor-section bg-gradient-to-br from-purple-900/40 to-indigo-900/40 py-8 md:py-12 lg:py-16 rounded-lg md:rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-4">
            
            {/* Pagas al ver Resultados */}
            <div className="guarantee-column">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/pago.jpg" 
                alt="Pago" 
                width={597} 
                height={583}
                className="mx-auto"
              />
              <h3>Pagas al ver Resultados</h3>
              <p style={{textAlign: 'center'}}>Como medida de garantía el maestro Ovidio solo usted pagara cuando vea resultados en su trabajo.</p>
            </div>

            {/* Consulta Gratis */}
            <div className="guarantee-column">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Image 
                  src="https://brujo.net/curanderos/wp-content/uploads/2022/03/whatsapp.png" 
                  alt="WhatsApp" 
                  width={183} 
                  height={178}
                  className="mx-auto cursor-pointer"
                />
              </a>
              <h3>Consulta Gratis</h3>
              <p style={{textAlign: 'center'}}>El santero no cobrará por las consultas que usted realice. Él utilizará su altar y sus herramientas esotéricas para develar su consulta.</p>
            </div>

            {/* Seguimiento a su caso */}
            <div className="guarantee-column">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/vela.png" 
                alt="Vela" 
                width={587} 
                height={547}
                className="mx-auto"
              />
              <h3>Seguimiento a su caso</h3>
              <p style={{textAlign: 'center'}}>No solamente realizamos un trabajo y nos olvidamos de usted, por el contrario, hacemos un seguimiento de su caso y mejoramos cada vez los resultados.</p>
            </div>

          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Oferta de la semana */}
        <section className="elementor-section bg-gradient-to-r from-red-900/50 to-pink-900/50 py-8 md:py-12 lg:py-16 rounded-lg md:rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center max-w-6xl mx-auto px-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">Oferta de la semana!</h2>
              <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 md:mb-8">
                Recibe el 10% de descuento por todos los trabajos espirituales que realices con el maestro Ovidio. Llame ya, no pierda la oportunidad.
              </h3>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="elementor-button">
                <span className="elementor-button-icon">📱</span>
                <span className="elementor-button-text">Consultar por WhatsApp</span>
              </a>
            </div>
            <div className="flex justify-center">
              <Image 
                src="https://brujo.net/curanderos/wp-content/uploads/2022/03/amarres-deamor-e1648222073257.png" 
                alt="Amarres de Amor" 
                width={470} 
                height={373}
                className="max-w-full h-auto"
              />
            </div>
          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Testimonios */}
        <section className="elementor-section bg-gradient-to-br from-indigo-900/40 to-purple-900/40 py-8 md:py-12 lg:py-16 rounded-lg md:rounded-xl">
          <div className="elementor-container text-center mb-8 md:mb-12 px-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4">Testimonios</h2>
            <p className="text-sm sm:text-base md:text-lg">Clientes leales, no solo regresan, no solo me recomiendan, insisten en que sus amigos hagan consultas conmigo.</p>
          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Testimonio de Maria */}
        <section className="elementor-section testimonial-section px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center max-w-6xl mx-auto">
            <div className="relative p-8 md:p-10 rounded-lg" 
                 style={{
                   background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.3), rgba(59, 7, 100, 0.5))',
                   border: '2px solid #d4af37',
                   boxShadow: '0 8px 32px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)'
                 }}>
              <div className="absolute top-4 left-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❝</div>
              <div className="absolute bottom-4 right-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❞</div>
              <p className="text-base md:text-lg mb-6 italic relative z-10" style={{color: '#e8e8e8', fontFamily: 'Georgia, serif', lineHeight: '1.8'}}>
                Yo le recomiendo al maestro por que de verdad que si sabe hacer trabajos con buenos resultados. Busqué mucho a un buen maestro hasta que lo encontré.
              </p>
              <div className="text-center pt-4 border-t-2" style={{borderColor: '#d4af37'}}>
                <div className="font-bold text-lg" style={{color: '#d4af37', fontFamily: 'Georgia, serif'}}>Maria Zambrano</div>
                <div className="text-sm" style={{color: '#c0c0c0'}}>Los Ángeles, California</div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative rounded-lg overflow-hidden" style={{border: '3px solid #d4af37', boxShadow: '0 8px 32px rgba(212, 175, 55, 0.3)'}}>
                <Image 
                  src="https://brujo.net/curanderos/wp-content/uploads/2022/03/maria-testmonio.jpeg" 
                  alt="Testimonio Maria" 
                  width={952} 
                  height={960}
                  className="mystical-image"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Testimonios adicionales sin foto */}
        <section className="elementor-section px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
            
            {/* Testimonio 1 */}
            <div className="relative p-8 md:p-10 rounded-lg" 
                 style={{
                   background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.3), rgba(59, 7, 100, 0.5))',
                   border: '2px solid #d4af37',
                   boxShadow: '0 8px 32px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)'
                 }}>
              <div className="absolute top-4 left-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❝</div>
              <div className="absolute bottom-4 right-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❞</div>
              <p className="text-base md:text-lg mb-6 italic relative z-10" style={{color: '#e8e8e8', fontFamily: 'Georgia, serif', lineHeight: '1.8'}}>
                Estaba desesperada porque mi pareja me había dejado. El maestro Ovidio me hizo un amarre de amor muy poderoso y en menos de un mes mi pareja regresó rogándome que volviéramos. ¡Es increíble lo efectivo que es!
              </p>
              <div className="text-center pt-4 border-t-2" style={{borderColor: '#d4af37'}}>
                <div className="font-bold text-lg" style={{color: '#d4af37', fontFamily: 'Georgia, serif'}}>Carmen López</div>
                <div className="text-sm" style={{color: '#c0c0c0'}}>Miami, Florida</div>
              </div>
            </div>

            {/* Testimonio 2 */}
            <div className="relative p-8 md:p-10 rounded-lg" 
                 style={{
                   background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.3), rgba(59, 7, 100, 0.5))',
                   border: '2px solid #d4af37',
                   boxShadow: '0 8px 32px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)'
                 }}>
              <div className="absolute top-4 left-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❝</div>
              <div className="absolute bottom-4 right-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❞</div>
              <p className="text-base md:text-lg mb-6 italic relative z-10" style={{color: '#e8e8e8', fontFamily: 'Georgia, serif', lineHeight: '1.8'}}>
                Tenía años buscando al amor de mi vida sin éxito. Después del trabajo del maestro, conocí a una persona maravillosa y ahora estamos comprometidos. Sus rituales son reales y funcionan de verdad.
              </p>
              <div className="text-center pt-4 border-t-2" style={{borderColor: '#d4af37'}}>
                <div className="font-bold text-lg" style={{color: '#d4af37', fontFamily: 'Georgia, serif'}}>José Martínez</div>
                <div className="text-sm" style={{color: '#c0c0c0'}}>Houston, Texas</div>
              </div>
            </div>

            {/* Testimonio 3 */}
            <div className="relative p-8 md:p-10 rounded-lg" 
                 style={{
                   background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.3), rgba(59, 7, 100, 0.5))',
                   border: '2px solid #d4af37',
                   boxShadow: '0 8px 32px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)'
                 }}>
              <div className="absolute top-4 left-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❝</div>
              <div className="absolute bottom-4 right-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❞</div>
              <p className="text-base md:text-lg mb-6 italic relative z-10" style={{color: '#e8e8e8', fontFamily: 'Georgia, serif', lineHeight: '1.8'}}>
                Mi relación estaba llena de peleas y discusiones. El maestro Ovidio hizo un endulzamiento y ahora mi pareja y yo vivimos en armonía total. Recomiendo sus servicios al 100%.
              </p>
              <div className="text-center pt-4 border-t-2" style={{borderColor: '#d4af37'}}>
                <div className="font-bold text-lg" style={{color: '#d4af37', fontFamily: 'Georgia, serif'}}>Patricia Fernández</div>
                <div className="text-sm" style={{color: '#c0c0c0'}}>Chicago, Illinois</div>
              </div>
            </div>

            {/* Testimonio 4 */}
            <div className="relative p-8 md:p-10 rounded-lg" 
                 style={{
                   background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.3), rgba(59, 7, 100, 0.5))',
                   border: '2px solid #d4af37',
                   boxShadow: '0 8px 32px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)'
                 }}>
              <div className="absolute top-4 left-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❝</div>
              <div className="absolute bottom-4 right-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❞</div>
              <p className="text-base md:text-lg mb-6 italic relative z-10" style={{color: '#e8e8e8', fontFamily: 'Georgia, serif', lineHeight: '1.8'}}>
                Había una persona que me estaba haciendo daño con brujería. El maestro me hizo una limpia espiritual y pude sentir el cambio inmediatamente. Ahora mi vida está llena de paz y prosperidad.
              </p>
              <div className="text-center pt-4 border-t-2" style={{borderColor: '#d4af37'}}>
                <div className="font-bold text-lg" style={{color: '#d4af37', fontFamily: 'Georgia, serif'}}>Roberto Sánchez</div>
                <div className="text-sm" style={{color: '#c0c0c0'}}>Nueva York</div>
              </div>
            </div>

            {/* Testimonio 5 */}
            <div className="relative p-8 md:p-10 rounded-lg col-span-1 md:col-span-2 max-w-2xl mx-auto" 
                 style={{
                   background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.3), rgba(59, 7, 100, 0.5))',
                   border: '2px solid #d4af37',
                   boxShadow: '0 8px 32px rgba(212, 175, 55, 0.2), inset 0 0 20px rgba(212, 175, 55, 0.1)'
                 }}>
              <div className="absolute top-4 left-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❝</div>
              <div className="absolute bottom-4 right-4 text-6xl opacity-30" style={{color: '#d4af37'}}>❞</div>
              <p className="text-base md:text-lg mb-6 italic relative z-10" style={{color: '#e8e8e8', fontFamily: 'Georgia, serif', lineHeight: '1.8'}}>
                Consulté con varios brujos antes de encontrar al maestro Ovidio. Él es el único que realmente me dio resultados verdaderos. Su experiencia y conocimiento son incomparables. ¡Gracias maestro!
              </p>
              <div className="text-center pt-4 border-t-2" style={{borderColor: '#d4af37'}}>
                <div className="font-bold text-lg" style={{color: '#d4af37', fontFamily: 'Georgia, serif'}}>Lucía Ramírez</div>
                <div className="text-sm" style={{color: '#c0c0c0'}}>San Antonio, Texas</div>
              </div>
            </div>

          </div>
        </section>

        {/* Divider */}
        <section className="elementor-section">
          <div className="elementor-divider">
            <span className="elementor-divider-separator">
              <div className="elementor-icon text-5xl">✡️</div>
            </span>
          </div>
        </section>

        {/* Footer con CTA Final */}
        <section className="elementor-section bg-gradient-to-r from-purple-900 to-indigo-900 py-8 md:py-12 lg:py-16 rounded-lg md:rounded-xl text-center px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 md:mb-8">¿Listo para cambiar tu vida?</h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
            Contáctame ahora y comencemos a trabajar en tu felicidad. La consulta es completamente gratuita.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="elementor-button text-base sm:text-lg md:text-xl px-8 sm:px-10 md:px-12 py-3 md:py-4">
            <span className="elementor-button-icon">📱</span>
            <span className="elementor-button-text">Contactar Ahora</span>
          </a>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black/50 py-6 md:py-8 mt-12 md:mt-16 text-center px-4">
        <p className="text-sm sm:text-base">© 2025 Curandero Ovidio - Amarres de Amor, Brujería de Pareja, Endulzamientos y Hechizos Fuertes</p>
        <p className="mt-2 text-xs sm:text-sm text-gray-400">Todos los derechos reservados</p>
      </footer>
    </div>
  )
}
