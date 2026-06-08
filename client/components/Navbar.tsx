import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu as MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Menú", href: "/menu" },
  //  { name: "Tarjeta", href: "/inicio2" },
  //  { name: "Nosotros", href: "/#nosotros" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-xl md:text-2xl font-bold font-serif text-primary tracking-tighter uppercase italic transition-all group-hover:scale-110">
            Fuego <span className="text-foreground italic">&</span> Sazón
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-sm font-medium hover:text-primary transition-colors uppercase italic tracking-wider"
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="relative bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase italic tracking-widest px-6">
            <Link to="/carrito">
              Hacer Pedido
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 bg-secondary text-secondary-foreground text-xs font-black rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "md:hidden absolute top-20 left-0 w-full bg-background border-b border-border p-4 transition-all duration-300 ease-in-out",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        )}
      >
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-lg font-medium p-2 hover:bg-muted rounded-md uppercase italic tracking-wider"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button asChild className="relative w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase italic tracking-widest py-6">
            <Link to="/carrito" onClick={() => setIsOpen(false)}>
              Hacer Pedido
              {cartCount > 0 && (
                <span className="absolute top-0 right-4 -translate-y-1/2 bg-secondary text-secondary-foreground text-xs font-black rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
