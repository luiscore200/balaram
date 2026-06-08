import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/data/menuData";
import { Link } from "react-router-dom";

const Menu = () => {
  return (
    <section id="menu" className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-4 py-1">
            Nuestra Carta
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black font-serif italic uppercase tracking-tighter">
            Menú de <span className="text-primary italic">Fuego</span> & Sazón
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto italic">
            Descubre nuestros deliciosos hamburguesas, perros calientes, salchipapas y más. Cada plato preparado con pasión y los mejores ingredientes.
          </p>
        </div>

        <Tabs defaultValue="hamburguesas" className="w-full">
          <TabsList className="flex flex-wrap h-auto justify-center bg-transparent gap-2 mb-12">
            {MENU_CATEGORIES.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border px-6 py-2 rounded-full font-bold uppercase tracking-wider text-xs md:text-sm transition-all"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {MENU_CATEGORIES.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {MENU_ITEMS.filter((item) => item.category === category.id).map((item) => (
                  <Card key={item.id} className="bg-card/50 border-none overflow-hidden hover:bg-card transition-colors group">
                    <CardContent className="p-0 flex flex-col sm:flex-row gap-6 h-full">
                      <div className="w-full sm:w-40 h-40 overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={`${item.name} - ${item.description}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-6 sm:p-4 flex-grow flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-lg md:text-xl font-bold font-serif text-foreground uppercase italic leading-tight">
                              {item.name}
                            </h3>
                            {item.popular && (
                              <Badge variant="outline" className="border-primary text-primary text-[10px] font-black uppercase italic tracking-tighter ml-2 flex-shrink-0">
                                Popular
                              </Badge>
                            )}
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                            {item.description}
                          </p>
                        </div>
                        <div className="text-primary font-black text-lg tracking-widest group-hover:scale-110 transition-transform origin-left">
                          ${item.price.toLocaleString('es-CO')}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-20 text-center">
          <p className="text-muted-foreground text-sm italic mb-8">
            * Todos nuestros platos se sirven con amor y la pasión de Betty. ¡Pasión por la parrilla, sabor que se recuerda!
          </p>
          <div className="p-12 border-2 border-dashed border-primary/20 rounded-3xl bg-primary/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors" />
            <h3 className="text-3xl font-black font-serif italic uppercase mb-4 tracking-tighter">
              ¿Quieres algo especial?
            </h3>
            <p className="text-muted-foreground mb-8 italic">
              Betty prepara combos personalizados y pedidos especiales. Contáctanos para diseñar tu experiencia ideal.
            </p>
            <Link to="/carrito" className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground font-black px-10 py-4 rounded-full uppercase tracking-[0.2em] italic transition-all transform hover:scale-105 shadow-xl shadow-primary/20">
              Hacer Pedido Ahora
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
