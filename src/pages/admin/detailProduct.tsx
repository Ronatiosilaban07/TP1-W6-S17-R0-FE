import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../services/api";

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string | null;
}

const AdminDetailProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <p className="p-10">Loading...</p>;

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <Link to="/admin/products" className="text-blue-500">
        ← Back
      </Link>

      {product.image && (
        <img
          src={import.meta.env.VITE_BASE_URL_IMAGE + product.image}
          className="w-full h-72 object-contain my-4"
        />
      )}

      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-xl text-[#43BCC9]">
        Rp {product.price.toLocaleString("id-ID")}
      </p>
      <p className="mt-4">{product.description}</p>
    </div>
  );
};

export default AdminDetailProduct;
