"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  MessageCircle,
  Camera,
  Play,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white overflow-hidden">

      {/* HERO */}
      <section className="relative py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-700/30 to-pink-500/20 blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 p-5 rounded-full backdrop-blur-lg shadow-2xl animate-pulse">
              <ShoppingBag size={55} />
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Ressky Store
          </h1>

          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-300">
            Selamat datang di website resmi Ressky Store.
            Tempat informasi, media sosial, dan layanan terbaik untuk semua customer kami.
          </p>

          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/6285607622451"
            target="_blank"
            className="inline-block mt-8 bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-2xl shadow-2xl"
          >
            Hubungi Sekarang
          </motion.a>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-white/10"
        >
          <h2 className="text-4xl font-bold mb-6 text-pink-400">
            Tentang Kami
          </h2>

          <p className="text-lg text-gray-300">
            Ressky Store adalah brand modern yang menyediakan berbagai kebutuhan dan layanan terbaik.
          </p>
        </motion.div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14 text-pink-400">
            Media Sosial Kami
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* WhatsApp */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-center border border-white/10"
            >
              <MessageCircle className="mx-auto mb-4" size={50} />

              <h3 className="text-2xl font-bold mb-3">WhatsApp</h3>

              <a
                href="https://wa.me/6285607622451"
                target="_blank"
                className="inline-block bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-2xl font-bold"
              >
                Chat Sekarang
              </a>
            </motion.div>

            {/* YouTube */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-center border border-white/10"
            >
              <Play className="mx-auto mb-4" size={50} />

              <h3 className="text-2xl font-bold mb-3">YouTube</h3>

              <a
                href="https://youtube.com/@resskyulilalbab?si=f8dIuJWg3E1BVkHe"
                target="_blank"
                className="inline-block bg-red-500 hover:bg-red-400 text-white px-6 py-3 rounded-2xl font-bold"
              >
                Buka YouTube
              </a>
            </motion.div>

            {/* Instagram */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-8 text-center border border-white/10"
            >
              <Camera className="mx-auto mb-4" size={50} />

              <h3 className="text-2xl font-bold mb-3">Instagram</h3>

              <a
                href="https://www.instagram.com/resssky.ua"
                target="_blank"
                className="inline-block bg-pink-500 hover:bg-pink-400 text-white px-6 py-3 rounded-2xl font-bold"
              >
                Buka Instagram
              </a>
            </motion.div>

          </div>
        </div>
      </section>

      {/* INFO */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-10 border border-white/10">
          <h2 className="text-4xl font-bold mb-6 text-pink-400">
            Informasi
          </h2>

          <ul className="space-y-4 text-lg text-gray-300">
            <li>📍 Indonesia</li>
            <li>📞 085607622451</li>
            <li>📧 resskystore@gmail.com</li>
          </ul>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-center py-6 border-t border-white/10">
        <p className="text-gray-400">
          © 2026 Ressky Store
        </p>
      </footer>

    </div>
  );
}