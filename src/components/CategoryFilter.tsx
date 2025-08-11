import { Button } from "@/components/ui/button";
import { categories } from "@/data/jewelry";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export const CategoryFilter = ({ selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-3 text-base font-medium transition-all duration-300 ${
            selectedCategory === category
              ? "bg-gold hover:bg-gold-dark text-luxury-text shadow-lg"
              : "border-gold-light text-luxury-text hover:bg-gold-light hover:border-gold"
          }`}
        >
          {category}
        </Button>
      ))}
    </div>
  );
};