import React, { useEffect } from 'react'
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { useAuthStore } from '../../Stores/useAuthStore.js';
import MapComponent from '../../Utils/MapComponent '
import mapContext from '../../Contexts/mapContext.js';
function Home() {
    const {authUser} = useAuthStore();
    const {setMap} = React.useContext(mapContext);

    useEffect(() => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        setMap([pos.coords.latitude, pos.coords.longitude]);
                        console.log(pos.coords.latitude, pos.coords.longitude)
                    },
                    (err) => {
                        console.error("Error getting location:", err);
                        setMap([28.6139, 77.2090]); 
                    }
                );
            } else {
                console.error("Geolocation not supported");
                setMap([28.6139, 77.2090]);
            }
        }, []);
    
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 to-white">

            {/* Hero Section */}
            <motion.section
                className="flex flex-col items-center justify-center text-center py-14 px-6"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl md:text-5xl font-bold text-green-700 mb-3">
                    Welcome, {authUser.name} 🌱
                </h2>
                <p className="text-gray-600 text-lg max-w-xl mb-6">
                    Explore food donations available near you and make requests in just one click.
                </p>

                <div className="flex items-center bg-white px-4 py-2 rounded-full shadow border border-green-200">
                    <Compass className="text-green-600 w-5 h-5 mr-2" />
                    <span className="text-gray-700 font-medium">Detecting Location Automatically</span>
                </div>
            </motion.section>

            {/* Map Section */}
            <MapComponent/>

            {/* Quick Navigation Cards */}
            <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-8 px-8 pb-16 max-w-4xl mx-auto w-full mt-19"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
            >
                <a
                    href="/available-foods"
                    className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-transform hover:-translate-y-2 border border-green-100 text-center"
                >
                    <h3 className="text-2xl font-semibold text-green-700 mb-3">🍲 Available Foods</h3>
                    <p className="text-gray-600 text-sm">
                        Discover freshly donated food within 7 km of your location.
                    </p>
                </a>

                <a
                    href="/your-requests"
                    className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-transform hover:-translate-y-2 border border-green-100 text-center"
                >
                    <h3 className="text-2xl font-semibold text-green-700 mb-3">📋 Your Requests</h3>
                    <p className="text-gray-600 text-sm">
                        Track your requested food items and view pickup details.
                    </p>
                </a>
            </motion.div>
        </div>
    )
}

export default Home