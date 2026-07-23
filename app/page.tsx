"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api";
import ProductCard from "@/components/ui/ProductCard";
import ProductSkeleton from "@/components/ui/ProductSkeleton";
import { Product } from "@/types";

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState<"default" | "price-low" | "price-high">("default");

  const { data: products = [], isLoading } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: getProducts,
    staleTime: 5 * 60 * 1000,
  });

  const filteredAndSorted = useMemo(() => {
    return products
      .filter((product) => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortOption === "price-low") return a.price - b.price;
        if (sortOption === "price-high") return b.price - a.price;
        return 0;
      });
  }, [products, searchTerm, selectedCategory, sortOption]);

  const categories = ["All", "electronics", "jewelery", "men's clothing", "women's clothing"];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-5xl font-bold tracking-tight text-[#293286]">
          All Products
        </h1>
        <p className="text-black mt-3 text-lg">Discover our curated collection</p>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search products by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-5 py-3.5 pl-12 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#293286] bg-white shadow-sm"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</div>
        </div>

        {/* Category Filter */}
        <div className="relative min-w-[180px]">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-5 py-3.5 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#015E45] bg-white shadow-sm appearance-none text-[#015E45] font-medium"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "All Categories" : cat}
              </option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#015E45]">▼</div>
        </div>

        {/* Sort Filter */}
        <div className="relative min-w-[200px]">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as "default" | "price-low" | "price-high")}
            className="w-full px-5 py-3.5 border border-gray-200 rounded-2xl focus:outline-none focus:border-[#015E45] bg-white shadow-sm appearance-none text-[#015E45] font-medium"
          >
            <option value="default">Sort by Relevance</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#015E45]">▼</div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">{filteredAndSorted.length} products found</p>
      </div>

      {filteredAndSorted.length === 0 ? (
        <p className="text-center text-gray-500 py-20">No products found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAndSorted.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}