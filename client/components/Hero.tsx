import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-20 flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background with texture/image overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80')] bg-cover bg-center opacity-25 filter grayscale-[0.3]" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />

      <div className="container mx-auto px-4 text-center z-10 space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000">
        <div className="mx-auto w-full max-w-[300px] md:max-w-[500px] transform hover:scale-105 transition-transform duration-500 hover:drop-shadow-[0_0_40px_rgba(242,101,34,0.5)]">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fc989bda297974855b1f4f701209a6f0c?format=webp&width=800&height=1200"
            alt="Fuego & Sazón - Auténtico sabor a la brasa, hamburguesas y perros calientes"
            className="w-full h-auto"
            loading="eager"
            width={500}
            height={750}
          />
        </div>

        <div className="space-y-4 max-w-2xl mx-auto">
          <Badge className="bg-primary/20 text-primary border-primary/30 uppercase italic font-black tracking-widest px-6 py-1.5 backdrop-blur-sm animate-pulse">
            El auténtico sabor de la alta cocina
          </Badge>
          <h1 className="text-4xl md:text-7xl font-serif font-black uppercase italic tracking-tighter leading-none">
            <span className="text-foreground">El Poder del </span>
            <span className="text-primary italic">Fuego </span>
            <span className="text-secondary italic">en Cada </span>
            <span className="text-foreground">Bocado</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-xl mx-auto italic leading-relaxed">
            Betty te invita a vivir una experiencia gastronómica única, combinando los mejores cortes a la brasa con el secreto de la casa.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-4">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase italic tracking-widest px-14 py-9 rounded-full shadow-2xl shadow-primary/40 transition-all transform hover:-translate-y-2 active:scale-95 text-2xl border-none"
          >
            <a href="#menu">Ver el Menú</a>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="w-1 h-12 bg-gradient-to-b from-primary to-transparent rounded-full" />
      </div>
    </section>
  );
};

export default Hero;
