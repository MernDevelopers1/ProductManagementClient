import Footer from "@/component/Footer";
import Navbar from "@/component/Navbar";
import ProductCardDemo from "@/component/Products";
import React from "react";

const page = () => {
  return (
    <>
      <Navbar />
      <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 w-full    ">
        <h1 className="text-4xl font-bold mb-8">
          Welcome to the Product Management System
        </h1>
        <ProductCardDemo />
      </main>
      <Footer />
    </>
  );
};

export default page;
