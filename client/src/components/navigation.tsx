import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { scrollToSection } from "@/lib/utils";

const navLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#wellness", label: "Wellness" },
  { href: "/#contact", label: "Contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white/90 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 min-w-0">
            <a href="/#home" className="flex items-center space-x-2">
              <img src="/logo.png" alt="Renewal Recovery Logo" className="h-10 w-10 object-contain" />
              <span className="font-bold text-slate-800 truncate text-lg sm:text-xl">Newlife Recovery</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-600 hover:text-primary transition-colors duration-300 px-3 py-2 rounded-md font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/services"
              className="text-slate-600 hover:text-primary transition-colors duration-300 px-3 py-2 rounded-md font-medium"
            >
              Services
            </a>
            <a
              href="/gallery"
              className="text-slate-600 hover:text-primary transition-colors duration-300 px-3 py-2 rounded-md font-medium"
            >
              Gallery
            </a>
            <a
              href="http://localhost:3000"
              className="border border-primary text-primary px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:bg-primary hover:text-white"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              Login
            </a>
            <a
              href="/donate"
              className="bg-red-600 hover:bg-emerald-600 text-white px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 font-semibold"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              Donate Now
            </a>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-4 mt-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-left text-slate-600 hover:text-primary transition-colors py-2 px-2 rounded-md font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="/services"
                    className="text-left text-slate-600 hover:text-primary transition-colors py-2 px-2 rounded-md font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Services
                  </a>
                  <a
                    href="/gallery"
                    className="text-left text-slate-600 hover:text-primary transition-colors py-2 px-2 rounded-md font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Gallery
                  </a>
                  <a
                    href="http://localhost:3000"
                    className="text-left text-primary border border-primary hover:bg-primary hover:text-white transition-colors py-2 px-2 rounded-md font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </a>
                  <a
                    href="/donate"
                    className="bg-primary hover:bg-emerald-600 text-white w-full mt-4 rounded-full px-6 py-2 font-semibold text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Donate Now
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
