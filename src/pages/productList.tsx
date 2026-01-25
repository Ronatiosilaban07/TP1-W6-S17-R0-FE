import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

/** Struktur data product */
interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string; // optional biar aman
}

const ProductList: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    API.get<Product[]>("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div>
        <div className="p-20 bg-[#43BCC9] flex flex-col gap-5">
            <p className="font-sans text-5xl text-white font-bold">
                Selamat Datang di LoveSkin
            </p>
            <div>
                <p className="font-sans text-2xl text-white">
                    Rumah Skincare Pilihan untuk Kulit Sehatmu
                </p>
                <p className="font-sans text-xl text-white">
                    Temukan produk skincare terpercaya, lengkap, dan berkualitas untuk semua jenis kulit
                </p>
            </div>
        </div>
        <p className="pl-20 pr-20 pt-10 font-sans text-2xl">Belanja Sekarang</p>
        {products.length > 0 ?
            <div className="
            grid
            grid-cols-[repeat(auto-fill,minmax(200px,1fr))]
            justify-start
            gap-5
            pl-20
            pr-20
            pt-10
            pb-20
            ">
                {products.map((product) => (
                <Link 
                    to={`/products/${product._id}`}
                    key={product._id}
                    style={{
                    border: "1px solid #ccc",
                    padding: 10,
                    borderRadius: 8,
                    }}
                >
                    {/* IMAGE */}
                    {product.image && (
                    <img
                        src={import.meta.env.VITE_BASE_URL_IMAGE + product.image}
                        alt={product.name}
                        style={{
                        width: "100%",
                        height: 150,
                        objectFit: "cover",
                        borderRadius: 6,
                        marginBottom: 8,
                        }}
                    />
                    )}

                    <h3>{product.name}</h3>
                    <p>Rp {product.price}</p>
                </Link>
                ))}
            </div>
                :
            <div className="flex justify-center p-20">
                <p>Belum Ada Product Tersedia!</p>
            </div>
        }
    </div>
  );
};

export default ProductList;
