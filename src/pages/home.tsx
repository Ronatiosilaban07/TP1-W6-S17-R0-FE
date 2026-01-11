import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="p-20 bg-[#43BCC9] flex flex-col gap-5 h-[100%] justify-center">
      <p className="font-sans text-5xl text-white font-bold">LoveSkin</p>
        <p className="font-sans text-2xl text-white">
            Rumah Skincare Pilihan untuk Kulit Sehatmu
        </p>
        <p className="font-sans text-xl text-white">
            Temukan produk skincare terpercaya, lengkap, dan berkualitas untuk semua jenis kulit
        </p>
        <Link to="/products">Belanja Sekarang</Link>
    </div>
  );
};

export default Home;
