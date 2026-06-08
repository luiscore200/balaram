import { Link } from "react-router-dom";
import { useSEO } from "@/hooks/useSEO";

const MenuPage = () => {
  useSEO({
    title: "Menú | Hamburguesas, Perros Calientes y Salchipapas",
    description: "Conoce nuestro completo menú: hamburguesas artesanales, perros calientes especiales, salchipapas, picadas y bebidas refrescantes. Todos nuestros platos preparados con pasión.",
    canonical: "https://fuegosazon.com/menu",
  });
  return (
    <div className="min-h-screen bg-black p-4 md:p-8 flex items-center justify-center">
      {/* Menu Container */}
      <div className="relative w-full max-w-6xl bg-background border-4 border-secondary/30 rounded-lg overflow-hidden shadow-2xl">
        
        {/* Background with texture */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80')] bg-cover bg-center opacity-15 filter grayscale-[0.3]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />

        {/* Content */}
        <div className="relative p-8 md:p-16">
          {/* Header with Logo */}
          <div className="text-center mb-12 space-y-4">
            <div className="mx-auto w-48 md:w-64 mb-6">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fdfbc2a8aefcc49fc93040ca86156a811%2Fc989bda297974855b1f4f701209a6f0c?format=webp&width=800&height=1200"
                alt="Fuego & Sazón Logo"
                className="w-full h-auto drop-shadow-[0_0_20px_rgba(242,101,34,0.3)]"
              />
            </div>
            <p className="text-secondary font-black italic uppercase tracking-widest text-xs md:text-sm">
              Pasión por la Parrilla, Sabor que se Recuerda
            </p>
          </div>

          {/* Menu Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            
            {/* HAMBURGUESAS */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-black font-serif italic uppercase text-center md:text-left tracking-tighter">
                <span className="text-secondary">●</span> HAMBURGUESAS
              </h2>
              <div className="space-y-4">
                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Hamburguesa Sencilla</h3>
                    <span className="text-primary font-black text-lg">$21.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Pan Brioche, 120g carne de res, vegetales, queso americano y cheddar, tocineta, salsa de la casa
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Hamburguesa Doble Deluxe</h3>
                    <span className="text-primary font-black text-lg">$25.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Pan orégano, 120g carne de res, 120g cerdo, tocineta, queso cheddar y americano, salsa de la casa
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Hamburguesa La Triple X</h3>
                    <span className="text-primary font-black text-lg">$28.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Pan orégano parmesano, 120g res, 120g cerdo, pollo a la plancha, queso cheddar y americano, tocineta
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Hamburguesa La Carnívora</h3>
                    <span className="text-primary font-black text-lg">$35.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Pan Brioche, pollo a la plancha, 120g cerdo, 120g carne desmechada, vegetales, tocineta, salsa
                  </p>
                </div>
              </div>
            </div>

            {/* PERROS CALIENTES */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-black font-serif italic uppercase text-center md:text-left tracking-tighter">
                <span className="text-secondary">●</span> PERROS CALIENTES
              </h2>
              <div className="space-y-4">
                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Perro Sencillo</h3>
                    <span className="text-primary font-black text-lg">$13.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Salchicha, salsa de la casa, papa ripio, cebolla, queso mozzarella, tocineta
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Perro Chori Dog</h3>
                    <span className="text-primary font-black text-lg">$16.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Chorizo, salsa de la casa, cebolla, papa ripio, queso mozzarella
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Perro Suizo House</h3>
                    <span className="text-primary font-black text-lg">$22.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Salchicha suiza, salsa de la casa, cebolla, papa ripio, tocineta, queso mozzarella
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Perro de la Casa</h3>
                    <span className="text-primary font-black text-lg">$26.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Salchicha ranchera, carnes a la parrilla, cebolla, salsa de la casa, papa ripio, queso mozzarella
                  </p>
                </div>
              </div>
            </div>

            {/* SALCHIPAPAS Y PICADAS */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-black font-serif italic uppercase text-center md:text-left tracking-tighter">
                <span className="text-secondary">●</span> SALCHIPAPAS Y PICADAS
              </h2>
              <div className="space-y-4">
                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Salchipapa Sencilla</h3>
                    <span className="text-primary font-black text-lg">$18.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Papas, salchicha, salsas de la casa, queso, papas ripio
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Salchi Triple Mix</h3>
                    <span className="text-primary font-black text-lg">$26.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Papas, chorizo, salchicha, butifarra, salsa de la casa, papa ripio, queso mozzarella y costeño
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Picada La Sencillita</h3>
                    <span className="text-primary font-black text-lg">$28.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Papas, chorizo, butifarra, pollo, cerdo, queso costeño y mozzarella, papa ripio, salsas
                  </p>
                </div>

                <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Picada Real</h3>
                    <span className="text-primary font-black text-lg">$40.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Papa, chorizo, salchicha, pollo, cerdo y res, salsa de la casa, papa ripio, queso costeño y mozzarella
                  </p>
                </div>
              

              <div className="border-b border-primary/20 pb-3">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-foreground uppercase italic tracking-wide text-sm">Picada Costeña</h3>
                    <span className="text-primary font-black text-lg">$60.000</span>
                  </div>
                  <p className="text-muted-foreground text-xs italic leading-tight">
                    Papa, chorizo, salchicha, butifarra, cerdo, carne desmechada, salsa de la casa, papa ripio, queso costeño, queso mozzarella, tocineta.
                  </p>
                </div>
              </div>
           </div>

            {/* ADICIONALES Y BEBIDAS */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-black font-serif italic uppercase text-center md:text-left tracking-tighter">
                <span className="text-secondary">●</span> ADICIONALES
              </h2>
              <div className="space-y-3 mb-8">
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Cebolla Caramelizada</span>
                  <span className="text-primary font-black">$5.000</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Papas a la Francesa</span>
                  <span className="text-primary font-black">$5.000</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Plátanos Maduros</span>
                  <span className="text-primary font-black">$5.000</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Queso Mozzarella</span>
                  <span className="text-primary font-black">$7.000</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Queso Costeño</span>
                  <span className="text-primary font-black">$7.000</span>
                </div>
              </div>

              <h2 className="text-2xl md:text-3xl font-black font-serif italic uppercase text-center md:text-left tracking-tighter mt-8">
                <span className="text-secondary">●</span> BEBIDAS
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Coca-Cola 400ml</span>
                  <span className="text-primary font-black">$4.000</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Limonada de Coco</span>
                  <span className="text-primary font-black">$13.000</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Soda Tropical</span>
                  <span className="text-primary font-black">$13.000</span>
                </div>
                <div className="flex justify-between items-center border-b border-primary/20 pb-2">
                  <span className="font-medium text-foreground uppercase italic text-xs">Bebida Frutos Rojos</span>
                  <span className="text-primary font-black">$13.000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Message */}
          <div className="text-center border-t border-primary/20 pt-8 mt-12 space-y-3">
            <p className="text-foreground font-black italic uppercase tracking-widest text-sm">
              Calle 33 # 75C-80, Laureles • +57 323 4379181
            </p>
            <p className="text-muted-foreground italic text-xs">
              Cada plato es preparado con pasión y los mejores ingredientes. ¡Pasión por la parrilla, sabor que se recuerda!
            </p>
            <Link to="/" className="inline-block mt-4 text-primary font-bold hover:text-secondary transition-colors uppercase italic tracking-wider text-xs">
              ← Volver al Inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
