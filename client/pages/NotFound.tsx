import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 text-center">
      <div className="max-w-md space-y-8">
        <div className="relative inline-block">
          <h1 className="text-[12rem] font-serif font-black italic text-primary/10 leading-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-serif font-black uppercase italic tracking-tighter text-foreground">
              ¡Se apagó el Fuego!
            </span>
          </div>
        </div>
        
        <div className="space-y-4">
          <p className="text-xl text-muted-foreground italic leading-relaxed">
            Parece que la página que buscas se ha esfumado entre el humo. No te preocupes, el asado todavía te espera en el inicio.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase italic tracking-widest px-10 py-6 rounded-full shadow-xl shadow-primary/20 transition-all">
            <Link to="/">Volver al Inicio</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
