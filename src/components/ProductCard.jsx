import "../App.css";

const ProductCard = ({
  image,
  name,
  price,
  discount,
  rating,
  category,
  stock,
}) => {
  return (
    <div className="w-full bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-64 object-cover bg-gray-200"
        />

        {/* Discount Badge */}
        <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow">
          {discount}%
        </div>
      </div>

      <div className="p-3 space-y-1">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
          {name}
        </h3>

        <p className="text-green-600 font-bold">${price}</p>

        <div className="flex items-center text-xs text-gray-500 gap-2">
          <span>⭐ {rating}</span>
          <span className="text-gray-300">|</span>
          <span>{stock} sold</span>
        </div>

        <p className="text-xs text-gray-400">✅ {category}</p>
      </div>
    </div>
  );
};

export default ProductCard;
