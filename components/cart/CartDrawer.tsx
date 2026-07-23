"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import {
  removeFromCart,
  decreaseQuantity,
  addToCart,
} from "@/store/slices/cartSlice";
import { formatPrice } from "@/lib/utils";
import { X } from "lucide-react";
import Image from "next/image";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: Props) {
  const items = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="p-5 border-b flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#293286]">Your Cart</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-5 h-5 text-[#293286]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {items.length === 0 ? (
            <p className="text-center text-gray-500 mt-20">
              Your cart is empty
            </p>
          ) : (
            items.map((item) => (
              <div key={item.product.id} className="flex gap-4">
                <div className="relative w-20 h-20 bg-gray-50 rounded-xl shrink-0">
                  <Image
                    src={item.product.image}
                    alt={item.product.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-[#293286] line-clamp-2">
                    {item.product.title}
                  </h3>
                  <p className="text-sm text-[#015E45] font-semibold mt-1">
                    {formatPrice(item.product.price)}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.product.id))
                      }
                      className="w-7 h-7 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 text-[#293286]"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => dispatch(addToCart(item.product))}
                      className="w-7 h-7 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50 text-[#293286]"
                    >
                      +
                    </button>

                    <button
                      onClick={() =>
                        dispatch(removeFromCart(item.product.id))
                      }
                      className="ml-auto text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t space-y-4">
            <div className="flex justify-between text-lg font-bold text-[#293286]">
              <span>Total</span>
              <span className="text-[#015E45]">{formatPrice(total)}</span>
            </div>
            <button className="w-full bg-[#F2C430] hover:bg-amber-400 text-black py-3.5 rounded-xl font-semibold text-base transition shadow-lg hover:shadow-xl">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}