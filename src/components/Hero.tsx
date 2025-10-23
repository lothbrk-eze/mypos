import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-glow text-primary-foreground py-20 md:py-32 lg:py-40 flex items-center justify-center min-h-[500px] shadow-lg">
      {/* Optional: Add a subtle background image or pattern here for more visual interest */}
      {/* <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'url("https://via.placeholder.com/1920x1080")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div> */}

      {/* decorative background blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-background/20 blur-3xl opacity-50" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-background/20 blur-3xl opacity-50" />
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight drop-shadow-md">
          Your One-Stop Shop for Everything
        </h2>
        <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto opacity-90 leading-relaxed">
          Discover amazing deals on home appliances, electronics, fashion accessories, and everyday commodities. Quality products, affordable prices.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-xl mx-auto">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input 
              placeholder="What are you looking for?" 
              className="pl-10 h-12 md:h-14 bg-background text-foreground text-base rounded-lg border-2 border-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all duration-300"
            />
          </div>
          <Button variant="secondary" className="w-full sm:w-auto h-12 md:h-14 px-8 text-base font-semibold hover:scale-105 transition-transform duration-300 shadow-md">
            Search <ArrowRight className="ml-2 h-5 w-5" />
            
          </Button>
        </div>
        {/* benefits row */}
        <div className="mt-12 flex flex-wrap justify-center gap-4 md:gap-6 opacity-95">
          <span className="inline-flex items-center rounded-full bg-background/20 px-4 py-2 text-sm md:text-base font-medium text-primary-foreground shadow-sm animate-fade-in-up">
            Free delivery over KSh 5,000
          </span>
          <span className="inline-flex items-center rounded-full bg-background/20 px-4 py-2 text-sm md:text-base font-medium text-primary-foreground shadow-sm animate-fade-in-up delay-100">
            Secure payments
          </span>
          <span className="inline-flex items-center rounded-full bg-background/20 px-4 py-2 text-sm md:text-base font-medium text-primary-foreground shadow-sm animate-fade-in-up delay-200">
            24/7 support
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;