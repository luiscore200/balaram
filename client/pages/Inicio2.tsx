import { MapPin } from "lucide-react";

const Inicio2 = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* 2:1 Aspect Ratio Banner Container */}
      <div className="relative w-full max-w-5xl aspect-[2/1] overflow-hidden rounded-xl border border-border shadow-2xl bg-background">
        
        {/* Background with texture/image overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80')] bg-cover bg-center opacity-40 filter grayscale-[0.2]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
        
        {/* Content Layout */}
        <div className="relative h-full w-full flex items-center px-8 md:px-16">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full">
            
            {/* Logo on the side */}
            <div className="w-56 md:w-80 flex-shrink-0 transform hover:scale-105 transition-transform duration-500 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] drop-shadow-[0_0_20px_rgba(242,101,34,0.3)]">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fc989bda297974855b1f4f701209a6f0c?format=webp&width=800&height=1200"
                alt="Fuego & Sazón Logo"
                className="w-full h-auto"
              />
            </div>

            {/* Legend and Address */}
            <div className="flex-grow space-y-3 text-center md:text-left">
              <h1 className="text-2xl md:text-5xl font-serif font-black uppercase italic tracking-tighter leading-none mb-2">
                <span className="text-white">El Poder del </span><br className="hidden md:block" />
                <span className="text-primary italic">Fuego </span>
                <span className="text-secondary italic">en Cada </span>
                <span className="text-white">Bocado</span>
              </h1>

              <p className="text-white/80 text-xs md:text-lg font-medium italic leading-relaxed max-w-xl">
                Betty te invita a vivir una experiencia gastronómica única, combinando los mejores cortes a la brasa con el secreto de la casa.
              </p>

              <div className="pt-2 space-y-1">
                <div className="inline-flex items-center gap-2 text-white/90 font-bold uppercase italic tracking-widest text-[10px] md:text-base">
                  <MapPin className="text-primary" size={20} />
                  <span>Calle 33 # 75C-80</span>
                </div>
                <p className="text-white/60 text-[10px] md:text-sm font-medium italic">
                  Laureles – Medellín
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative subtle flame accent */}
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-primary/5 rounded-full pointer-events-none" />
      </div>
    </div>
  );
};

export default Inicio2;
