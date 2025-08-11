import { useState, useMemo } from "react";
import { JewelryCard } from "@/components/JewelryCard";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { jewelryData } from "@/data/jewelry";

export const Catalogue = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = useMemo(() => {
    return jewelryData.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-gradient-warm">
      {/* Header */}
      <header className="bg-gradient-gold py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-luxury-text mb-4">
            Jewelry Catalogue
          </h1>
          <p className="text-xl text-luxury-text-light max-w-2xl mx-auto">
            Discover our exquisite collection of handcrafted jewelry pieces
          </p>
        </div>
      </header>

      {/* Search and Filters */}
<div className="py-12 px-6 bg-gradient-to-b from-transparent to-warm-white/50">
        <div className="max-w-7xl mx-auto space-y-8">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search jewelry..."
          />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>
      </div>

      {/* Products Grid */}
      <main className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredItems.map((item) => (
                <JewelryCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-luxury-text mb-4">
                No jewelry found
              </h3>
              <p className="text-luxury-text-light">
                Try adjusting your search terms or category filter
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};