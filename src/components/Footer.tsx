import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-muted py-12 md:py-16 border-t border-border shadow-inner">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div>
            <Link to="/" className="font-bold text-xl mb-4 inline-block bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              SokoGarden
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Your trusted marketplace for quality products and amazing deals across Kenya.
            </p>
          </div>
          <div>
            <h5 className="font-semibold text-lg mb-4 text-foreground">Categories</h5>
            <ul className="space-y-3 text-sm">
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Home Appliances</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Fashion</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Kitchen</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-lg mb-4 text-foreground">Support</h5>
            <ul className="space-y-3 text-sm">
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Shipping Info</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Returns</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold text-lg mb-4 text-foreground">Connect</h5>
            <ul className="space-y-3 text-sm">
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Facebook</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Twitter</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">Instagram</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary transition-colors">WhatsApp</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 SokoGarden. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;