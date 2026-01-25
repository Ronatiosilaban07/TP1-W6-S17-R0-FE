import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import AdminNavbar from '../../components/AdminNavbar'
interface Product {
  _id: string;
  name: string;
  price: number;
  image: string | null;
}

const AdminProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = () => {
    API.get<Product[]>("/products").then((res) => setProducts(res.data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus produk ini?"
    );
    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      // refresh list
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal menghapus produk");
    }
  };

  return (
    <>
    <AdminNavbar />
    <div className="p-10">
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Products</h1>
        <Link
          to="/admin/products/create"
          className="bg-[#43BCC9] text-white px-4 py-2 rounded flex justify-center items-center"
        >
            <p className="text-white">
             + Add Product
            </p>
        </Link>
      </div>

        <table className="table-auto w-full">
        <thead className="bg-gray-100">
            <tr>
            <th className="w-24 px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Image
            </th>
            <th className="w-1/3 px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Name
            </th>
            <th className="w-40 px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Price
            </th>
            <th className="w-48 px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Action
            </th>
            </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
            {products?.length > 0 && products?.map((p) => (
            <tr
                key={p._id}
                className="hover:bg-gray-50 transition"
            >
                {/* IMAGE */}
                <td className="px-4 py-3">
                {p.image ? (
                    <img
                    src={import.meta.env.VITE_BASE_URL_IMAGE + p.image}
                    alt={p.name}
                    className="w-16 h-16 object-cover rounded-md border"
                    />
                ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded-md" />
                )}
                </td>

                {/* NAME */}
                <td className="px-4 py-3 truncate font-medium text-gray-800">
                {p.name}
                </td>

                {/* PRICE */}
                <td className="px-4 py-3 text-gray-700">
                Rp {p.price.toLocaleString("id-ID")}
                </td>

                {/* ACTION */}
                <td className="px-4 py-3">
                <div className="flex items-center gap-3 text-sm">
                    <Link
                    to={`/admin/products/${p._id}`}
                    className="text-blue-600 hover:underline"
                    >
                    Detail
                    </Link>

                    <Link
                    to={`/admin/products/update/${p._id}`}
                    className="text-green-600 hover:underline"
                    >
                    Edit
                    </Link>

                    <div
                    onClick={() => handleDelete(p._id)}
                    className="text-red-600 hover:underline"
                    >
                    Delete
                    </div>
                </div>
                </td>
            </tr>
            ))}
        </tbody>
        </table>

    </div>
    </>
  );
};

export default AdminProducts;

