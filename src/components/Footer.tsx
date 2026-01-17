import { Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-lg">
              <span className="gradient-text">Vishwa</span>Conclave
            </span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#events" className="hover:text-primary transition-colors">Events</a>
            <a href="#team" className="hover:text-primary transition-colors">Team</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>
          
          <p className="text-sm text-muted-foreground">
            © 2025 VishwaConclave, VIT Pune
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
