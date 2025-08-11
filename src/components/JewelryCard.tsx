import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { JewelryItem } from "@/data/jewelry";
import { Eye, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface JewelryCardProps {
  item: JewelryItem;
}

export const JewelryCard = ({ item }: JewelryCardProps) => {
  const navigate = useNavigate();

  const handleViewDetails = () => {
    navigate(`/product/${item.id}`);
  };

  return (
    <Card className="group overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 bg-cream border-gold-light/40 hover:-translate-y-1">
      <div className="relative overflow-hidden bg-warm-white">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <CardContent className="p-4 sm:p-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-luxury-text mb-2 line-clamp-1">{item.name}</h3>
            <p className="text-xl sm:text-2xl font-bold text-gold-dark">${item.price.toLocaleString()}</p>
          </div>
          
          <p className="text-sm sm:text-base text-luxury-text-light leading-relaxed line-clamp-2">{item.description}</p>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleViewDetails}
              className="w-full sm:w-[125px] md:w-[135px] lg:w-[120px] xl:w-[120px] border-gold-dark/30 
                         hover:bg-gold-dark hover:text-warm-white transition-all 
                         duration-200 text-xs sm:text-sm md:text-base h-9 sm:h-10 md:h-11 px-1 lg:px-1"
            >
              <Eye className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1 lg:mr-0.5" />
              <span className="whitespace-nowrap">View Details</span>
            </Button>

            <Button
              size="sm"
              className="w-full sm:w-[135px] md:w-[145px] lg:w-[150px] xl:w-[190px] bg-gold-dark hover:bg-gold 
                         text-warm-white font-semibold relative overflow-hidden 
                         group/btn transform hover:scale-105 active:scale-95 
                         transition-all duration-200 text-xs sm:text-sm md:text-base 
                         h-9 sm:h-10 md:h-11 px-1 lg:px-1"
            >
              <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1 lg:mr-0.5" />
              <span className="relative z-10 whitespace-nowrap">Add to Cart</span>
              <div className="absolute inset-0 bg-gradient-gold opacity-0 group-hover/btn:opacity-100 transition-all duration-300 rounded" />
              <div className="absolute inset-0 bg-gold/20 opacity-0 group-active/btn:opacity-100 transition-opacity duration-100 rounded" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
