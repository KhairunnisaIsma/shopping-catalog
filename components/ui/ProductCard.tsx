"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import AddToCartButton from "./AddToCartButton";
import { motion } from "framer-motion";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      className="product-card bg-white rounded-2xl border overflow-hidden shadow-sm"
    >
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square bg-gray-50">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-6"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
        </div>
      </Link>

      <div className="p-5">
        {/* Kategori - Warna Hitam */}
        <p className="text-xs font-medium text-black uppercase tracking-wider mb-1">
          {product.category}
        </p>
        
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-[#293286] line-clamp-2 mb-3 hover:text-[#015E45] transition">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center justify-between">
          <span className="font-bold text-2xl text-[#015E45]">
            {formatPrice(product.price)}
          </span>
          <AddToCartButton product={product} />
        </div>
      </div>
    </motion.div>
  );
}