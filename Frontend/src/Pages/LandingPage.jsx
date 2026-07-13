import { motion } from "framer-motion";
import logo from "../assets/FoodBridge.png";
import {Link} from "react-router"
import {useEffect } from "react";
import { useAuthStore } from "../Stores/useAuthStore.js";

export default function LandingPage() {
  const { getUser} = useAuthStore();
  useEffect(() => {
    const getUserLogin = async()=>{
      await getUser();
    }
    getUserLogin();
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-bold text-green-600 flex items-center gap-2"
        >
          <img src={logo} alt="" className="w-17 rounded-lg"/>
          FoodBridge
        </motion.h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
        >
          <Link to="/login">Login / Sign Up</Link>
        </motion.button>
      </header>

      {/* Hero Section */}
      <motion.section
        id="home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center flex-1 text-center px-6 py-16 bg-gradient-to-r from-green-50 to-blue-50"
      >
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4"
        >
          Share Surplus. Spread Smiles.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl"
        >
          Connecting food donors with people in need, instantly.
        </motion.p>

        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
          >
            Donate Food
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Request Food
          </motion.button>
        </div>
      </motion.section>

      {/* Quick Info Section */}
      <section
        id="about"
        className="grid md:grid-cols-3 gap-6 px-8 py-12 bg-white shadow-inner"
      >
        {[
          { title: "🥘 Donate Food", text: "List your surplus food easily and help reduce waste.", color: "text-green-600" },
          { title: "📦 Request Food", text: "Browse nearby food listings and reserve what you need.", color: "text-blue-600" },
          { title: "🚚 Get It Fast", text: "Pickup or get food delivered through volunteers.", color: "text-gray-800" },
        ].map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            viewport={{ once: true }}
            className="text-center p-6 bg-gray-50 rounded-lg shadow-sm"
          >
            <h3 className={`text-xl font-semibold ${card.color} mb-2`}>
              {card.title}
            </h3>
            <p className="text-gray-600">{card.text}</p>
          </motion.div>
        ))}
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="px-8 py-16 bg-green-600 text-white text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Join us in reducing food waste and fighting hunger.
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold"
        >
          <Link to="/login">Get Started →</Link>
        </motion.button>
      </motion.section>

      {/* Footer */}
      <footer className="px-8 py-6 bg-gray-100 text-gray-600 text-center">
        <p className="mb-2">
          <a href="#about" className="hover:text-green-600 mx-2">About</a>|
          <a href="#help" className="hover:text-green-600 mx-2">Help</a>|
          <a href="#contact" className="hover:text-green-600 mx-2">Contact</a>
        </p>
        <p>© {new Date().getFullYear()} FoodBridge</p>
      </footer>
    </div>
  );
}