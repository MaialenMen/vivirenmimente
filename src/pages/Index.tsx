import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import maialen from "@/assets/maialen-photo.jpg";
import maialenProfessional from "@/assets/maialen-professional.jpg";
import maialenKilimanjaro from "@/assets/maialen-kilimanjaro.jpg";
import bookFrontCover from "@/assets/book-front-cover.png";
import bookBackCover from "@/assets/book-back-cover.png";
import { ArrowDown, Heart, Users, BookOpen, ExternalLink, Calendar, ArrowRight, Mail, Instagram } from "lucide-react";

const Index = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToHome = () => {
    const element = document.getElementById('home');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-subtle">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Vivir en <span className="text-primary">mi mente</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-medium">
              Espacio de supervivencia para familiares y personas con enfermedad mental
            </p>
          </div>

          {/* Author photo */}
          <div className="mb-8">
            <div className="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full overflow-hidden shadow-warm border-4 border-white">
              <img 
                src={maialen} 
                alt="Maialen Mendinueta - Autora del libro"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Value proposition */}
          <div className="mb-12">
            <h2 className="text-2xl md:text-3xl text-primary font-semibold mb-4">
              Maialen Mendinueta
            </h2>
            <p className="text-lg md:text-xl text-warm-gray max-w-3xl mx-auto leading-relaxed">
              Vivir una vida plena incluso con enfermedad mental es posible. 
              Un lugar de esperanza que combina experiencias reales y herramientas prácticas 
              para quienes sufren y aman a alguien con enfermedad mental.
            </p>
          </div>

          {/* CTA Button */}
          <Button 
            variant="hero" 
            size="lg" 
            onClick={scrollToServices}
            className="text-lg px-8 py-6 h-auto"
          >
            Conóceme
            <ArrowDown className="ml-2" size={20} />
          </Button>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sobre Mí
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            {/* Text Content */}
            <div className="space-y-6 text-lg text-warm-gray leading-relaxed order-2 md:order-1">
              <p>
                Soy <strong className="text-primary">Maialen Mendinueta</strong>, nacida en Legazpi, Gipuzkoa, en 1980. 
                Soy odontóloga y especialista en ortodoncia, pero mi historia va más allá de mi profesión.
              </p>
              <p>
                Desde los 17 años convivo con diagnósticos de psicosis y trastorno bipolar tipo II. 
                He atravesado brotes psicóticos y periodos de depresión que me han enseñado mucho 
                sobre la vida, la resiliencia y la importancia de no rendirse.
              </p>
              <p>
                A pesar de todo, he construido una carrera profesional sólida, he viajado por lugares 
                increíbles —desde los Andes hasta el Himalaya— y he formado una familia maravillosa. 
                Cada experiencia me ha demostrado que la vida puede ser plena incluso cuando convives 
                con una enfermedad mental.
              </p>
              <p>
                Después de años de silencio, decidí hablar abiertamente sobre mi realidad. Mi objetivo 
                es romper tabúes, aportar esperanza y mostrar que <strong className="text-primary">la enfermedad mental 
                puede cambiar tu vida, pero no tiene por qué impedir que la vivas con plenitud, 
                autenticidad y esperanza</strong>.
              </p>
            </div>

            {/* Images */}
            <div className="flex flex-col gap-6 order-1 md:order-2">
              <div className="rounded-lg overflow-hidden shadow-warm">
                <img 
                  src={maialenProfessional} 
                  alt="Maialen Mendinueta - Odontóloga y especialista en ortodoncia"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-warm">
                <img 
                  src={maialenKilimanjaro} 
                  alt="Maialen en la cumbre del Kilimanjaro - Viviendo la vida con plenitud"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center">
            <Button 
              variant="hero" 
              size="lg" 
              onClick={scrollToServices}
              className="text-lg px-8 py-6 h-auto"
            >
              Descubre cómo puedo acompañarte
              <ArrowDown className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="min-h-screen flex items-center justify-center px-4 py-16 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Blog
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Reflexiones, experiencias y recursos para entender y acompañar la salud mental
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Blog Post 1 */}
            <Card className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
              <CardContent className="p-6">
                <div className="flex flex-col">
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Próximamente</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    Convivir con la psicosis: mi experiencia
                  </h3>
                  <p className="text-warm-gray leading-relaxed mb-4 flex-grow">
                    Comparto cómo he aprendido a reconocer las señales, gestionar los momentos difíciles 
                    y seguir adelante con esperanza y determinación.
                  </p>
                  <Button variant="soft" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Leer más
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Blog Post 2 */}
            <Card className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
              <CardContent className="p-6">
                <div className="flex flex-col">
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Próximamente</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    Para familiares: cuando alguien que amas sufre
                  </h3>
                  <p className="text-warm-gray leading-relaxed mb-4 flex-grow">
                    Herramientas prácticas y consejos para acompañar a un ser querido con enfermedad mental 
                    sin perder tu propio bienestar en el camino.
                  </p>
                  <Button variant="soft" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Leer más
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Blog Post 3 */}
            <Card className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
              <CardContent className="p-6">
                <div className="flex flex-col">
                  <div className="flex items-center text-muted-foreground text-sm mb-4">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Próximamente</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    Rompiendo el silencio: por qué decidí hablar
                  </h3>
                  <p className="text-warm-gray leading-relaxed mb-4 flex-grow">
                    Después de años ocultando mi diagnóstico, decidí compartir mi historia. 
                    Te cuento por qué y cómo cambió mi vida.
                  </p>
                  <Button variant="soft" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    Leer más
                    <ArrowRight className="ml-2" size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="min-h-screen flex items-center justify-center px-4 py-16 bg-gradient-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Entre nosotr@s
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Recursos y comunidad para acompañarte en este camino de comprensión y apoyo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Community Service */}
            <Card className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 p-4 bg-gradient-warm rounded-full">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Entre nosotras</h3>
                  <div className="mb-6 p-6 bg-gradient-subtle rounded-lg">
                    <Heart className="w-12 h-12 text-primary mx-auto mb-2" />
                  </div>
                  <p className="text-warm-gray text-lg leading-relaxed mb-6">
                    Una comunidad para comentar nuestras experiencias de salud mental 
                    o las de nuestros familiares. Un espacio seguro donde compartir, 
                    aprender y encontrar apoyo mutuo.
                  </p>
                  <Button 
                    variant="soft" 
                    size="lg"
                    className="w-full"
                    onClick={() => window.open('https://chat.whatsapp.com/IdOMWrMDPs9K7GFlHNSZNi', '_blank')}
                  >
                    Unirse a la comunidad
                    <Heart className="ml-2" size={18} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Workshops Service */}
            <Card className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 p-4 bg-gradient-warm rounded-full">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Talleres</h3>
                  <div className="mb-6 p-6 bg-gradient-subtle rounded-lg">
                    <BookOpen className="w-12 h-12 text-primary mx-auto mb-2" />
                  </div>
                  <p className="text-warm-gray text-lg leading-relaxed mb-6">
                    Sesiones grupales donde compartir herramientas prácticas 
                    y estrategias de apoyo. Un espacio para el crecimiento 
                    personal y el fortalecimiento de vínculos familiares.
                  </p>
                  <Button 
                    variant="soft" 
                    size="lg"
                    className="w-full"
                    onClick={() => window.location.href = '/talleres'}
                  >
                    Información sobre talleres
                    <ExternalLink className="ml-2" size={18} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Back to home button */}
          <div className="text-center">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={scrollToHome}
              className="text-lg px-8 py-4 h-auto border-2 border-primary hover:bg-primary hover:text-primary-foreground"
            >
              Volver al inicio
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-16 bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contacto
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              ¿Tienes alguna pregunta o quieres compartir tu historia? Estoy aquí para escucharte
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Email Card */}
            <Card className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 p-4 bg-gradient-warm rounded-full">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Email</h3>
                  <p className="text-warm-gray text-lg mb-6">
                    Escríbeme para consultas, colaboraciones o simplemente para conversar
                  </p>
                  <a 
                    href="mailto:maialen@vivirenmimente.com"
                    className="text-primary hover:text-primary/80 font-semibold text-lg transition-colors"
                  >
                    maialen@vivirenmimente.com
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Instagram Card */}
            <Card className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
              <CardContent className="p-8">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 p-4 bg-gradient-warm rounded-full">
                    <Instagram className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Instagram</h3>
                  <p className="text-warm-gray text-lg mb-6">
                    Sígueme para inspiración diaria, reflexiones y contenido sobre salud mental
                  </p>
                  <a 
                    href="https://instagram.com/vivirenmimente"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-primary/80 font-semibold text-lg transition-colors"
                  >
                    @vivirenmimente
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Legal Notice Section */}
      <section className="py-12 px-4 bg-muted/30 border-t">
        <div className="container mx-auto max-w-4xl">
          <details className="group">
            <summary className="cursor-pointer text-center text-sm text-muted-foreground hover:text-foreground transition-colors list-none flex items-center justify-center gap-2">
              <span>Aviso Legal</span>
              <span className="text-xs group-open:rotate-180 transition-transform">▼</span>
            </summary>
            <div className="mt-6 text-xs text-muted-foreground space-y-4 leading-relaxed">
              <p className="font-semibold text-foreground">
                El presente Aviso Legal regula el acceso, navegación y uso de este sitio web.
              </p>
              
              <div>
                <h4 className="font-semibold text-foreground mb-2">1. Información del Titular</h4>
                <p>Este sitio web es titularidad de Maialen Mendinueta, con domicilio de contacto a través del correo electrónico maialen@vivirenmimente.com y redes sociales @vivirenmimente.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">2. Usuarios</h4>
                <p>El acceso y/o uso del sitio web le atribuye la condición de Usuario, y acepta, desde dicho acceso y/o uso, el presente Aviso Legal.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">3. Condiciones de Uso</h4>
                <p>El Usuario se compromete a hacer un uso adecuado de los contenidos y servicios ofrecidos a través del sitio web, comprometiéndose a no incurrir en actividades ilícitas o contrarias a la buena fe y al orden público, ni a realizar acciones que puedan dañar el sitio web o impedir su normal utilización.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">4. Propiedad Intelectual e Industrial</h4>
                <p>Todos los derechos sobre el contenido, diseño y código fuente de este sitio web, incluyendo vídeos, fotografías, imágenes, textos, logotipos y diseños son titularidad del propietario del sitio. Queda expresamente prohibida la reproducción, transmisión, adaptación o distribución de los contenidos sin autorización expresa por escrito.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">5. Responsabilidad y Garantías</h4>
                <p>El titular ha adoptado las medidas necesarias para el correcto funcionamiento del sitio web, pero no puede hacerse responsable de la continuidad y disponibilidad de los contenidos, presencia de errores, virus informáticos, ni de interrupciones del servicio por mantenimiento o actualizaciones.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">6. Enlaces a Terceros</h4>
                <p>El sitio web puede contener enlaces a otros sitios web sobre los que el titular no tiene control. La inclusión de estos enlaces no implica la aprobación de sus contenidos ni asociación alguna con sus titulares.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">7. Protección de Datos</h4>
                <p>El uso de este sitio web puede requerir que los usuarios proporcionen datos personales. El titular trata esta información de acuerdo con la legislación aplicable en materia de protección de datos.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">8. Modificaciones</h4>
                <p>El presente Aviso Legal estará vigente con carácter indefinido. El titular podrá efectuar cambios sobre las disposiciones especificadas, que entrarán en vigor desde el momento de su publicación en el sitio web.</p>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">9. Legislación Aplicable</h4>
                <p>El presente Aviso Legal se rige por la legislación española. Para cualquier controversia derivada del mismo, las partes se someten a los juzgados y tribunales que correspondan conforme a derecho.</p>
              </div>
            </div>
          </details>
        </div>
      </section>
    </div>
  );
};

export default Index;