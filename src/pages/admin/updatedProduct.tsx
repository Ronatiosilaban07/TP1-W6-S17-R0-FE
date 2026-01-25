import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../services/api";

const AdminUpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => {
      setForm({
        name: res.data.name,
        price: res.data.price,
        description: res.data.description,
      });
      let Image = import.meta.env.VITE_BASE_URL_IMAGE + res.data.image
      setPreview(Image);
    });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("price", form.price);
    data.append("description", form.description);

    if (image) {
      data.append("image", image);
    }

    await API.put(`/products/${id}`, data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "multipart/form-data",
      },
    });

    navigate("/admin/products");
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Update Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="w-full h-48 object-contain border rounded"
          />
        )}

        <input
          type="file"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setImage(file);
              setPreview(URL.createObjectURL(file));
            }
          }}
        />

        <input
          value={form.name}
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          value={form.price}
          type="number"
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <textarea
          value={form.description}
          className="border p-2 w-full"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <button className="!bg-[#43BCC9] text-white px-4 py-2 rounded">
          Update
        </button>
      </form>
    </div>
  );
};

export default AdminUpdateProduct;
