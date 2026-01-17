import { useState, useEffect } from "react";
import "../App.css";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Homepage = () => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products");
      setProducts(res.data.products);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="px-32 pt-8 bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div key={item.id} className="flex flex-col">
              <ProductCard
                image={item.images[0]}
                discount={item.discountPercentage}
                name={item.title}
                price={item.price}
                rating={item.rating}
                category={item.category}
                stock={item.stock}
              />

              <Link to={`/product-detail/${item.id}`}>
                <button className="mt-2 mb-4 w-full rounded-md bg-black text-white py-2 text-sm hover:bg-gray-800 cursor-pointer">
                  Product Detail
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Homepage;
