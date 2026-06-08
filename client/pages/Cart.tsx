import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/data/menuData";
import { useCart } from "@/context/CartContext";
import { useSEO } from "@/hooks/useSEO";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react";

export default function Cart() {
  const { cart, addToCart, removeFromCart, updateQuantity } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("hamburguesas");

  useSEO({
    title: "Carrito | Realiza tu pedido",
    description: "Realiza tu pedido en Fuego & Sazón. Selecciona tus productos favoritos y completa tu compra de forma segura.",
    canonical: "https://fuegosazon.com/carrito",
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const message = cart
      .map((item) => `${item.quantity}x ${item.name} - $${item.price.toLocaleString('es-CO')}`)
      .join("\n");

    const whatsappNumber = "+573234379181";
    const whatsappMessage = encodeURIComponent(
      `Hola, quiero realizar el siguiente pedido:\n\n${message}\n\n*Total: $${total.toLocaleString('es-CO')}*`
    );

    window.open(`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, "_blank");
  };

  const filteredItems = MENU_ITEMS.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-background font-sans flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-black font-serif italic uppercase tracking-tighter mb-2">
              Realizar <span className="text-primary">Pedido</span>
            </h1>
            <p className="text-muted-foreground italic">
              Selecciona tus productos favoritos y procede al checkout
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Productos */}
            <div className="lg:col-span-2">
              <Tabs
                value={selectedCategory}
                onValueChange={setSelectedCategory}
                className="w-full"
              >
                <TabsList className="flex flex-wrap h-auto justify-start bg-transparent gap-2 mb-8 overflow-x-auto">
                  {MENU_CATEGORIES.map((category) => (
                    <TabsTrigger
                      key={category.id}
                      value={category.id}
                      className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground border border-border px-4 py-2 rounded-full font-bold uppercase tracking-wider text-xs md:text-sm transition-all flex-shrink-0"
                    >
                      {category.name}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {MENU_CATEGORIES.map((category) => (
                  <TabsContent key={category.id} value={category.id}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {MENU_ITEMS.filter(
                        (item) => item.category === category.id
                      ).map((item) => (
                        <Card
                          key={item.id}
                          className="bg-card/50 border-none overflow-hidden hover:bg-card transition-colors group"
                        >
                          <CardContent className="p-0 flex flex-col h-full">
                            <div className="w-full h-48 overflow-hidden">
                              <img
                                src={item.image}
                                alt={`${item.name} - ${item.description}`}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                loading="lazy"
                              />
                            </div>
                            <div className="p-4 flex-grow flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start mb-2">
                                  <h3 className="text-base font-bold font-serif text-foreground uppercase italic leading-tight flex-grow">
                                    {item.name}
                                  </h3>
                                  {item.popular && (
                                    <Badge
                                      variant="outline"
                                      className="border-primary text-primary text-[10px] font-black uppercase italic tracking-tighter ml-2 flex-shrink-0"
                                    >
                                      Popular
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-muted-foreground text-xs leading-relaxed italic line-clamp-2">
                                  {item.description}
                                </p>
                              </div>
                              <div className="mt-4 space-y-3">
                                <div className="text-primary font-black text-lg tracking-widest">
                                  ${item.price.toLocaleString("es-CO")}
                                </div>
                                <Button
                                  onClick={() =>
                                    addToCart({
                                      id: item.id,
                                      name: item.name,
                                      price: item.price,
                                      image: item.image,
                                    })
                                  }
                                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest py-2 text-sm"
                                >
                                  <ShoppingCart className="w-4 h-4 mr-2" />
                                  Agregar
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>

            {/* Resumen del carrito */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card/50 border border-border rounded-lg p-6 space-y-6">
                <h2 className="text-2xl font-black font-serif italic uppercase tracking-tighter">
                  Tu Pedido
                </h2>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cart.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8 italic">
                      No hay productos en el carrito
                    </p>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-3 bg-background/50 rounded-lg border border-border/50"
                      >
                        <div className="flex-grow min-w-0">
                          <p className="text-sm font-bold uppercase italic truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ${item.price.toLocaleString("es-CO")} c/u
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-1 hover:bg-primary/10 rounded transition-colors"
                            aria-label="Disminuir cantidad"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-6 text-center font-bold text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-1 hover:bg-primary/10 rounded transition-colors"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1 hover:bg-red-500/10 hover:text-red-500 rounded transition-colors ml-2"
                            aria-label="Eliminar producto"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {cart.length > 0 && (
                  <>
                    <div className="border-t border-border pt-4 space-y-2">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Subtotal:</span>
                        <span>${total.toLocaleString("es-CO")}</span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-black uppercase italic">Total:</span>
                        <span className="text-2xl font-black text-primary">
                          ${total.toLocaleString("es-CO")}
                        </span>
                      </div>

                      <Button
                        onClick={handleCheckout}
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase tracking-widest py-6 text-base"
                      >
                        Pedir por WhatsApp
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
