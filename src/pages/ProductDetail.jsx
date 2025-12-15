import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    getProductById(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Cargando...</p>;

  return (
    <div className="max-w-5xl mx-auto p-10 grid md:grid-cols-2 gap-10">
      <img src={product.image} className="w-full rounded-lg" />

      <div>
        <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
        <p className="mb-4">{product.description}</p>
        <p className="text-2xl font-bold text-blue-600 mb-6">${product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
}
