import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LocalBusinessSchema } from "@/components/LocalBusinessSchema";
import Index from "./pages/Index";
import Inicio2 from "./pages/Inicio2";
import MenuPage from "./pages/MenuPage";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <LocalBusinessSchema />
        <BrowserRouter>
          <Breadcrumbs />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/inicio2" element={<Inicio2 />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/carrito" element={<Cart />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
