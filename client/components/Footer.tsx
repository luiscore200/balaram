import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { SEO_CONFIG } from "@/utils/seoConfig";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12 px-4">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <Link to="/" className="text-3xl font-serif font-black italic text-primary">
            Fuego <span className="text-foreground italic">&</span> Sazón
          </Link>
          <p className="text-muted-foreground text-sm max-w-xs">
            Experimenta el auténtico sabor del asado tradicional, con la pasión y el sazón de Betty. Un lugar donde cada bocado es una historia de fuego y tradición.
          </p>
          <div className="flex gap-4 mt-2">
            <a
              href={SEO_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="Instagram de Fuego & Sazón"
            >
              <Instagram size={24} />
            </a>
            <a
              href={SEO_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="Facebook de Fuego & Sazón"
            >
              <Facebook size={24} />
            </a>
            <a
              href={SEO_CONFIG.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="WhatsApp de Fuego & Sazón"
            >
              <Phone size={24} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-foreground uppercase tracking-widest font-serif italic">
            Enlaces Rápidos
          </h4>
          <ul className="space-y-4 text-muted-foreground font-medium uppercase italic tracking-wider text-xs">
            <li>
              <Link to="/" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Menú
              </Link>
            </li>
            <li>
              <Link to="/inicio2" className="hover:text-primary transition-colors underline-offset-4 hover:underline font-bold text-foreground">
                Tarjeta Digital
              </Link>
            </li>
            <li>
              <Link to="/#nosotros" className="hover:text-primary transition-colors underline-offset-4 hover:underline">
                Nosotros
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div id="contacto">
          <h4 className="text-lg font-bold mb-6 text-foreground uppercase tracking-widest font-serif italic">
            Contacto
          </h4>
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex items-center justify-center md:justify-start gap-3">
              <MapPin size={20} className="text-primary flex-shrink-0" />
              <address className="not-italic">
                {SEO_CONFIG.contact.address.street}, {SEO_CONFIG.contact.address.city}
              </address>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
              <Phone size={20} className="text-primary flex-shrink-0" />
              <a
                href={`tel:${SEO_CONFIG.contact.phone}`}
                className="hover:text-primary transition-colors"
              >
                {SEO_CONFIG.contact.phone}
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-3">
              <Mail size={20} className="text-primary flex-shrink-0" />
              <a
                href={`mailto:${SEO_CONFIG.contact.email}`}
                className="hover:text-primary transition-colors"
              >
                {SEO_CONFIG.contact.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h4 className="text-lg font-bold mb-6 text-foreground uppercase tracking-widest font-serif italic">
            Horarios
          </h4>
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex justify-between items-center md:justify-between w-full md:max-w-[200px]">
              <span>Lunes - Jueves:</span>
              <span className="text-foreground font-medium">12 PM - 10 PM</span>
            </li>
            <li className="flex justify-between items-center md:justify-between w-full md:max-w-[200px]">
              <span>Viernes - Sábado:</span>
              <span className="text-foreground font-medium">12 PM - 11 PM</span>
            </li>
            <li className="flex justify-between items-center md:justify-between w-full md:max-w-[200px]">
              <span>Domingos:</span>
              <span className="text-foreground font-medium">11 AM - 9 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto mt-16 pt-8 border-t border-border text-center text-muted-foreground text-xs italic">
        <p>© {new Date().getFullYear()} Fuego & Sazón por Betty. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
