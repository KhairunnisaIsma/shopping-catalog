"use client";

import { useQuery } from "@tanstack/react-query";
import { getProduct } from "@/lib/api";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import AddToCartButton from "@/components/ui/AddToCartButton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { use } from "react";

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: Props) {
  const { id } = use(params);

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-gray-500">
        Loading product...
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-red-500 mb-4">Product not found</p>
        <Link href="/" className="text-[#293286] underline">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-[#293286] hover:text-[#015E45] mb-6 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition" />
        <span className="font-medium">Back to Products</span>
      </Link>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="relative aspect-square bg-gray-50 rounded-2xl border overflow-hidden">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-10"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium text-[#015E45] uppercase tracking-wider">
              {product.category}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2 leading-tight text-[#293286]">
              {product.title}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-[#015E45]">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm text-black">
              ★ {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>

          <p className="text-black leading-relaxed text-[17px]">
            {product.description}
          </p>

          <div className="pt-4">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}