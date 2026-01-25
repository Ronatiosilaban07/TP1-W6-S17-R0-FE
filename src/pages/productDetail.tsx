import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { FiMinus, FiPlus, FiChevronDown } from "react-icons/fi";

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!id) return;

    API.get<Product>(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(console.error);
  }, [id]);

  if (!product) return <p className="p-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* LEFT IMAGE */}
      <div>
        <div className="border rounded-lg overflow-hidden mb-4">
          <img
            src={import.meta.env.VITE_BASE_URL_IMAGE + product.image}
            alt={product.name}
            className="w-full h-[500px] object-contain"
          />
        </div>
      </div>

      {/* RIGHT INFO */}
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">{product.name}</h1>

        <p className="text-xl font-semibold">
          Rp {product.price.toLocaleString("id-ID")}
        </p>

        {/* Quantity */}
        <div>
          <p className="font-medium mb-2">Quantity</p>
          <div className="flex items-center gap-3">
            <button
              className="border px-3 py-2"
              onClick={() => setQty(Math.max(1, qty - 1))}
            >
              <FiMinus />
            </button>
            <span>{qty}</span>
            <button
              className="border px-3 py-2"
              onClick={() => setQty(qty + 1)}
            >
              <FiPlus />
            </button>
          </div>
        </div>

        {/* ACTION BUTTON */}
        <button className="w-full !bg-[#43BCC9] text-white py-3 rounded font-semibold hover:opacity-90">
          ADD TO CART
        </button>

        {/* ACCORDION */}
        <div className="border-t pt-4 space-y-3">
          <Accordion title="Product Detail">
            {product.description}
          </Accordion>

          <Accordion title="Shipping Information">
            Pengiriman dilakukan dalam 1–3 hari kerja.
          </Accordion>

          <Accordion title="Store Info">
            LoveSkin Official Store
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

/* Accordion Component */
const Accordion = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center font-medium"
      >
        {title}
        <FiChevronDown
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && <p className="text-gray-600 mt-2">{children}</p>}
    </div>
  );
};
