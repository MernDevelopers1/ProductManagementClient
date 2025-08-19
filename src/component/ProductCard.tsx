"use client";
import Image from "next/image";
import React from "react";

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  Price: string;
  onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  image,
  title,
  description,
  Price,
  onAddToCart,
}) => {
  return (
    <div className="flex flex-col bg-white rounded-lg shadow-md p-4 items-center max-w-xs w-full">
      <Image
        src={image}
        alt={title}
        width={5760}
        height={3840}
        className="w-full object-cover rounded-md"
      />
      <div className="flex-1 ml-4 w-full">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-gray-600 text-sm mt-1">{description}</p>
        <p className="text-gray-800 font-bold mt-2">{Price}</p>
      </div>
      <button
        className="bg-dark text-white px-4 py-2 rounded hover:bg-gray-800 ml-4 self-end"
        onClick={onAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
