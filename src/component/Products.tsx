"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "@/store/productSlice";
import { RootState, AppDispatch } from "@/store/store";

const categories = ["All", "Electronics", "Books", "Clothing"];

const ProductCardDemo: React.FC = () => {
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [category, setCategory] = useState("All");

  const dispatch = useDispatch<AppDispatch>();
  const { products, loading } = useSelector(
    (state: RootState) => state.product
  );

  useEffect(() => {
    dispatch(
      fetchProducts({
        search,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        category: category !== "All" ? category : undefined,
      })
    );
  }, [search, minPrice, maxPrice, category, dispatch]);

  const handleAddToCart = (title: string) => {
    alert(`Added ${title} to cart!`);
  };

  return (
    <div className="flex items-start w-[95%]">
      <div className="w-full p-10">
        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <input
            type="text"
            placeholder="Search by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 rounded border"
          />
          <input
            type="number"
            placeholder="Min price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="px-3 py-2 rounded border w-24"
          />
          <input
            type="number"
            placeholder="Max price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="px-3 py-2 rounded border w-24"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded border"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="flex items-center gap-4 flex-wrap">
            {products.map((product: any, idx: number) => (
              <ProductCard
                key={product._id || idx}
                image={product.image}
                title={product.title}
                description={product.description}
                Price={product.price}
                onAddToCart={() => handleAddToCart(product.title)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCardDemo;
