import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { jewelryData } from "@/data/jewelry";
import { ArrowLeft, ShoppingCart, Heart } from "lucide-react";

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = jewelryData.find((item) => item.id === id);

  if (!item) {
    return (
      <div className="min-h-screen bg-gradient-luxury flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-luxury-text mb-4">Product not found</h2>
          <Button onClick={() => navigate("/")} variant="outline">
            Return to Catalogue
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-luxury">
      {/* Header */}
      <header className="bg-gradient-gold py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="mb-6 border-luxury-text text-luxury-text hover:bg-luxury-text hover:text-gold"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Catalogue
          </Button>
        </div>
      </header>

      {/* Product Details */}
      <main className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-6">
              <Card className="overflow-hidden shadow-luxury bg-warm-white border-gold-light/30">
                <CardContent className="p-8">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-96 object-cover rounded-lg shadow-elegant"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <Card className="shadow-luxury bg-warm-white border-gold-light/30">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div>
                      <Badge className="bg-gold text-luxury-text mb-4">
                        {item.category}
                      </Badge>
                      <h1 className="text-4xl font-bold text-luxury-text mb-4">
                        {item.name}
                      </h1>
                      <p className="text-3xl font-bold text-gold">
                        ${item.price.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-luxury-text mb-3">
                        Description
                      </h3>
                      <p className="text-luxury-text-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-luxury-text mb-3">
                        Material
                      </h3>
                      <Badge variant="outline" className="border-gold text-luxury-text">
                        {item.material}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-luxury-text mb-3">
                        Features
                      </h3>
                      <ul className="space-y-2">
                        {item.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center text-luxury-text-light"
                          >
                            <span className="w-2 h-2 bg-gold rounded-full mr-3" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-4 pt-6">
                      <Button
                        size="lg"
                        className="flex-1 bg-gold hover:bg-gold-dark text-luxury-text font-semibold py-4"
                      >
                        <ShoppingCart className="w-5 h-5 mr-2" />
                        Add to Cart
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-gold text-luxury-text hover:bg-gold-light"
                      >
                        <Heart className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};