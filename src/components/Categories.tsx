import { Home, Smartphone, Coffee, Shirt, Zap, Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Categories = () => {
  const categories = [
    { icon: Home, name: "Home Appliances", count: "250+ items", color: "text-blue-600" },
    { icon: Smartphone, name: "Electronics", count: "180+ items", color: "text-purple-600" },
    { icon: Shirt, name: "Fashion & Accessories", count: "320+ items", color: "text-pink-600" },
    { icon: Coffee, name: "Kitchen & Dining", count: "150+ items", color: "text-orange-600" },
    { icon: Zap, name: "Tools & Hardware", count: "200+ items", color: "text-yellow-600" },
    { icon: Package, name: "General Commodities", count: "400+ items", color: "text-green-600" },
  ];

  return (
    <section className="py-10 md:py-16 bg-gradient-to-br from-background to-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-bold mb-3 text-foreground">Shop by Category</h3>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">Browse our wide selection of products across different categories to find exactly what you need.</p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="category-card transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
                <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                  <div className={`rounded-full p-3 mb-4 transition-colors duration-300 ${category.color.replace('text-', 'bg-')} bg-opacity-10`}>
                    <IconComponent className={`h-8 w-8 ${category.color}`} />
                  </div>
                  <h4 className="font-semibold mb-1 text-base text-foreground">{category.name}</h4>
                  <p className="text-sm text-muted-foreground">{category.count}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;