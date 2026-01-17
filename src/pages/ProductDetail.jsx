import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import Navbar from "../components/Navbar"

const ProductDetail = () => {
  const [product, setProduct] = useState({});
  const { id } = useParams();

  const getProductDetail = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    getProductDetail();
  }, [id]);

  return (
  <div>
    <Navbar />

    <div className="flex justify-center p-6 mt-16">
      <div className="w-full max-w-4xl shadow-xl rounded-lg p-6">
        <div className="flex gap-6 items-start">
          {product.thumbnail && (
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-72 h-72 object-cover rounded-md bg-gray-200"
            />
          )}

          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-green-600 mb-4">
              {product.title}
            </h2>

            <p className="text-lg font-medium mb-3">
              Price: ${product.price}
            </p>

            <p className="text-gray-700 leading-relaxed">
              {product.description}
            </p>

            <button className="border-none rounded-sm py-2 text-white font-bold cursor-pointer hover:bg-green-400 bg-green-500 w-full justify-start mt-8">Add To Cart</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

};

export default ProductDetail;
