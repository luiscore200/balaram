import { MapPin, Phone, Clock, MessageSquare } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const About = () => {
  return (
    <section id="nosotros" className="py-24 px-4 bg-card relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fe75c91e2084749a4840d83e4d1f41afd"
              alt="Betty preparando hamburguesas y carnes a la parrilla con fuego en Fuego & Sazón"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy"
            />
          </div>
        </div>

        <div className="space-y-8">
          <Badge variant="outline" className="border-primary text-primary px-4 py-1 uppercase tracking-widest font-black italic">
            Nuestra Historia
          </Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-black uppercase italic tracking-tighter text-foreground">
            La Pasión de <span className="text-primary italic">Betty</span>
          </h2>
          <div className="space-y-6 text-muted-foreground leading-relaxed italic text-lg">
            <p>
              Fuego & Sazón nació de una mesa familiar, del humo de la leña y de la sonrisa de Betty al ver a todos disfrutar de su sazón. Lo que comenzó como una tradición dominguera se convirtió en un refugio para los amantes de la buena carne.
            </p>
            <p>
              Aquí, no solo servimos comida; honramos el fuego. Seleccionamos cuidadosamente cada corte y permitimos que la brasa haga su magia, resaltando los sabores naturales con nuestro adobo secreto perfeccionado durante décadas.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
