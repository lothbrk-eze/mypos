import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground shadow-xl overflow-hidden relative z-0">
      {/* Decorative overlay for visual interest */}
      <div className="absolute inset-0 bg-black opacity-10 z-neg-1"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <h3 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-md">
          Unlock Your Potential, Start Selling Today!
        </h3>
        <p className="text-lg md:text-xl mb-10 opacity-95 max-w-3xl mx-auto leading-relaxed">
          Join thousands of successful sellers on Julicom. List your unique products and effortlessly reach a vast customer base across Kenya.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button size="lg" variant="secondary" className="px-8 py-3 text-base font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
            Become a Seller
          </Button>
          <Button size="lg" variant="outline" className="px-8 py-3 text-base font-semibold border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary shadow-lg hover:scale-105 transition-transform duration-300">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;