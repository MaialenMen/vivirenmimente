import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import oralHealthImage from "@/assets/oral-health-workshop.jpg";
import psychoticBreakImage from "@/assets/psychotic-break-workshop.jpg";

const Talleres = () => {
  const onlineWorkshops = [
    {
      id: 1,
      title: "La salud oral en la enfermedad mental",
      description: "Descubre la importante conexión entre la salud mental y la salud bucal. Aprende estrategias prácticas para mantener una buena higiene oral durante episodios de enfermedad mental y cómo los profesionales de la salud pueden brindar apoyo integral.",
      image: oralHealthImage,
      duration: "2 horas",
      participants: "15-20 personas",
      nextDate: "Próximamente"
    }
  ];

  const presentialWorkshops = [
    {
      id: 2,
      title: "Cómo detectar y ayudar en un brote psicótico",
      description: "Guía esencial para familiares y cuidadores sobre cómo identificar las señales tempranas de un brote psicótico y las mejores estrategias de intervención. Incluye técnicas de comunicación, cuándo buscar ayuda profesional y cómo crear un entorno de apoyo.",
      image: psychoticBreakImage,
      duration: "3 horas",
      participants: "12-16 personas",
      nextDate: "Próximamente"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-subtle py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Link to="/">
            <Button variant="ghost" className="mb-6 text-primary hover:text-primary-glow">
              <ArrowLeft className="mr-2" size={20} />
              Volver al inicio
            </Button>
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            Talleres
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Sesiones grupales donde compartir herramientas prácticas y estrategias de apoyo. 
            Un espacio para el crecimiento personal y el fortalecimiento de vínculos familiares.
          </p>
        </div>
      </header>

      {/* Workshops Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Online Workshops */}
          <div className="mb-16">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Talleres Online
              </h2>
              <p className="text-lg text-muted-foreground">
                Participa desde la comodidad de tu hogar
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {onlineWorkshops.map((workshop) => (
                <Card key={workshop.id} className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
                  <CardContent className="p-0">
                    <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                      <img 
                        src={workshop.image} 
                        alt={workshop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        {workshop.title}
                      </h3>
                      <p className="text-warm-gray text-lg leading-relaxed mb-6">
                        {workshop.description}
                      </p>
                      
                      {/* Workshop details */}
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-muted-foreground">
                          <Clock className="mr-3 text-primary" size={18} />
                          <span>Duración: {workshop.duration}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Users className="mr-3 text-primary" size={18} />
                          <span>Participantes: {workshop.participants}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Calendar className="mr-3 text-primary" size={18} />
                          <span>Próxima fecha: {workshop.nextDate}</span>
                        </div>
                      </div>

                      <Button 
                        variant="soft" 
                        size="lg"
                        className="w-full"
                        onClick={() => alert('Para más información, contacta conmigo')}
                      >
                        Solicitar información
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Presential Workshops */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Talleres Presenciales
              </h2>
              <p className="text-lg text-muted-foreground">
                Experiencias inmersivas con conexión directa
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {presentialWorkshops.map((workshop) => (
                <Card key={workshop.id} className="group hover:shadow-warm transition-all duration-300 transform hover:-translate-y-2 bg-card border-2 border-warm-peach-light">
                  <CardContent className="p-0">
                    <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                      <img 
                        src={workshop.image} 
                        alt={workshop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        {workshop.title}
                      </h3>
                      <p className="text-warm-gray text-lg leading-relaxed mb-6">
                        {workshop.description}
                      </p>
                      
                      {/* Workshop details */}
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-muted-foreground">
                          <Clock className="mr-3 text-primary" size={18} />
                          <span>Duración: {workshop.duration}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Users className="mr-3 text-primary" size={18} />
                          <span>Participantes: {workshop.participants}</span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Calendar className="mr-3 text-primary" size={18} />
                          <span>Próxima fecha: {workshop.nextDate}</span>
                        </div>
                      </div>

                      <Button 
                        variant="soft" 
                        size="lg"
                        className="w-full"
                        onClick={() => alert('Para más información, contacta conmigo')}
                      >
                        Solicitar información
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact section */}
          <div className="mt-16 text-center bg-gradient-subtle rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              ¿Interesado en más talleres?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Estamos desarrollando más talleres sobre salud mental. 
              Si tienes sugerencias o te gustaría ser notificado de nuevos talleres, contáctanos.
            </p>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => alert('Contacta conmigo para más información')}
              className="text-lg px-8 py-4 h-auto"
            >
              Contactar para más información
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Talleres;