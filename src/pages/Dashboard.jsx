import { FaShoppingCart, FaTruck, FaBan, FaDollarSign } from "react-icons/fa";
import PageHeader from "../components/PageHeader";
import { Link } from "react-router-dom";
import products from "../assets/products.json";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 via-white to-yellow-100">

      {/* NAVBAR */}
      <header className="backdrop-blur-md bg-white/70 shadow-md sticky top-0 z-50 border-b border-white/30">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

          <h1 className="text-4xl font-black text-orange-500 tracking-wide">
            Foodies
          </h1>

          <nav className="hidden md:flex gap-8 text-gray-700 font-semibold">
            <a href="#" className="hover:text-orange-500 transition">
              Home
            </a>

            <a href="#menu" className="hover:text-orange-500 transition">
              Menu
            </a>

            <a href="#about" className="hover:text-orange-500 transition">
              About
            </a>

            <a href="#footer" className="hover:text-orange-500 transition">
              Contact
            </a>
          </nav>

          <div className="flex gap-3">
            <Link to="/signin">
              <button className="px-5 py-2 rounded-xl border border-orange-400 text-orange-500 hover:bg-orange-50 transition">
                Sign In
              </button>
            </Link>

            <Link to="/signup">
              <button className="px-5 py-2 rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition shadow-lg">
                Sign Up
              </button>
            </Link>
          </div>

        </div>
      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold mb-6">
            Best Food Delivery App
          </div>

          <h1 className="text-6xl font-black text-gray-800 leading-tight mb-6">
            Makanan Enak,
            <span className="text-orange-500"> Delivery Cepat</span>
          </h1>

          <p className="text-lg text-gray-600 leading-8 mb-8 max-w-xl">
            Nikmati berbagai makanan favorit dengan tampilan modern,
            pemesanan cepat, dan pengalaman terbaik hanya di Foodies.
          </p>

          <div className="flex gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl shadow-xl font-bold transition hover:scale-105">
              Pesan Sekarang
            </button>

            <button className="bg-white border border-gray-300 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition">
              Explore Menu
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="relative">

            <div className="absolute -top-6 -left-6 w-full h-full bg-orange-300 rounded-[40px] blur-2xl opacity-30"></div>

            <img
              src="/download.jpg"
              alt="Food"
              className="relative w-[520px] rounded-[40px] shadow-2xl border-8 border-white"
            />

          </div>
        </div>

      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-8 py-20"
      >

        <div className="bg-white/70 backdrop-blur-lg rounded-[40px] shadow-xl p-12 border border-white/40">

          <div className="text-center mb-14">
            <h2 className="text-5xl font-black text-gray-800 mb-5">
              Tentang Foodies
            </h2>

            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-8">
              Foodies hadir untuk memberikan pengalaman pemesanan makanan
              yang cepat, praktis, modern, dan nyaman untuk semua pengguna.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-gradient-to-br from-orange-400 to-orange-500 text-white p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition">
              <h3 className="text-3xl font-bold mb-4">
                Cepat
              </h3>

              <p className="leading-7 text-orange-50">
                Pengiriman super cepat langsung ke lokasi kamu.
              </p>
            </div>

            <div className="bg-gradient-to-br from-yellow-400 to-orange-400 text-white p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition">
              <h3 className="text-3xl font-bold mb-4">
                Praktis
              </h3>

              <p className="leading-7 text-yellow-50">
                Pemesanan mudah dengan tampilan modern dan simpel.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white p-8 rounded-3xl shadow-xl hover:-translate-y-2 transition">
              <h3 className="text-3xl font-bold mb-4">
                Premium
              </h3>

              <p className="leading-7 text-gray-200">
                Menyediakan menu berkualitas dengan rasa terbaik.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* MENU */}
      <section id="menu" className="max-w-7xl mx-auto px-8 py-10">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-gray-800 mb-4">
            Menu Favorit
          </h2>

          <p className="text-gray-600 text-lg">
            Pilihan menu populer yang paling disukai pelanggan.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white/80 backdrop-blur-lg rounded-[35px] overflow-hidden shadow-xl hover:-translate-y-3 hover:shadow-2xl transition duration-300 border border-white/40"
            >

              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-60 object-cover hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">

                <h3 className="text-2xl font-black text-gray-800 mb-2">
                  {item.name}
                </h3>

                <p className="text-orange-500 font-bold text-xl mb-5">
                  {item.price}
                </p>

                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-2xl font-bold shadow-lg transition">
                  Order Now
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* FOOTER */}
      <footer
        id="footer"
        className="mt-20 bg-gray-900 text-white py-12"
      >

        <div className="max-w-7xl mx-auto px-8 text-center">

          <h2 className="text-4xl font-black text-orange-400 mb-4">
            Foodies
          </h2>

          <p className="text-gray-400 mb-8">
            Modern Food Delivery Platform
          </p>

          <div className="flex justify-center gap-8 text-lg">
            <a href="#" className="hover:text-orange-400 transition">
              Instagram
            </a>

            <a href="#" className="hover:text-orange-400 transition">
              Facebook
            </a>

            <a href="#" className="hover:text-orange-400 transition">
              WhatsApp
            </a>
          </div>

        </div>

      </footer>
          {/* FOOTER */}
<footer className="bg-gray-900 text-white py-14 mt-20">

  <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-4 gap-10">

    {/* LOGO */}
    <div>
      <h2 className="text-4xl font-black text-orange-400 mb-4">
        Foodies
      </h2>

      <p className="text-gray-400 leading-7">
        Platform pemesanan makanan modern dengan layanan cepat,
        praktis, dan terpercaya.
      </p>
    </div>

    {/* KONTAK */}
    <div>
      <h3 className="text-2xl font-bold mb-5">
        Kontak
      </h3>

      <p className="text-gray-400 mb-3">
        📧 foodies@gmail.com
      </p>

      <p className="text-gray-400">
        📞 +62 812-3456-7890
      </p>
    </div>

    {/* SOSIAL MEDIA */}
    <div>
      <h3 className="text-2xl font-bold mb-5">
        Sosial Media
      </h3>

      <div className="flex flex-col gap-3 text-gray-400">
        <a href="#" className="hover:text-orange-400 transition">
          Instagram
        </a>

        <a href="#" className="hover:text-orange-400 transition">
          Facebook
        </a>

        <a href="#" className="hover:text-orange-400 transition">
          Twitter
        </a>

        <a href="#" className="hover:text-orange-400 transition">
          TikTok
        </a>
      </div>
    </div>

    {/* PARTNER */}
    <div>
      <h3 className="text-2xl font-bold mb-5">
        Partner
      </h3>

      <div className="flex flex-col gap-3 text-gray-400">
        <p>GoFood</p>
        <p>GrabFood</p>
        <p>ShopeeFood</p>
      </div>
    </div>

  </div>

  {/* COPYRIGHT */}
  <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-500">
    © 2026 Foodies. All rights reserved.
  </div>

</footer>
    </div>
  );
}