"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import { Product } from "@/types";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useDispatch();

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() => dispatch(addToCart(product))}
      className="bg-[#F2C430] hover:bg-amber-400 text-[#293286] p-3 rounded-full shadow-md hover:shadow-lg transition"
    >
      <ShoppingBag className="w-4 h-4" />
    </motion.button>
  );
}