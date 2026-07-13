import React, { useEffect } from 'react'
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import MapComponent from '../../Utils/MapComponent '
import { Users, Utensils, Leaf, Clock } from "lucide-react";
import { useAuthStore } from '../../Stores/useAuthStore.js';
import mapContext from '../../Contexts/mapContext.js';
function Home() {
    const {authUser} = useAuthStore();
    const {setMap} = React.useContext(mapContext);
  const stats = [
    {
      title: "Meals Donated",
      value: "1,245",
      icon: <Utensils className="w-6 h-6 text-green-600" />,
      desc: "Plates of food provided to people in need",
    },
    {
      title: "People Helped",
      value: "980",
      icon: <Users className="w-6 h-6 text-blue-600" />,
      desc: "Unique individuals supported through donations",
    },
    {
      title: "CO₂ Saved",
      value: "320 kg",
      icon: <Leaf className="w-6 h-6 text-emerald-600" />,
      desc: "Estimated carbon footprint reduced via food rescue",
    },
    {
      title: "Volunteer Hours",
      value: "420",
      icon: <Clock className="w-6 h-6 text-purple-600" />,
      desc: "Total time spent by donors and helpers",
    },
  ];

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
    <div>
      <section className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 to-white">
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
                    Share your food donations with people in need nearby with just one click.
                </p>

                <div className="flex items-center bg-white px-4 py-2 rounded-full shadow border border-green-200">
                    <Compass className="text-green-600 w-5 h-5 mr-2" />
                    <span className="text-gray-700 font-medium">Detecting Location Automatically</span>
                </div>
            </motion.section>
        <MapComponent />
        <div className='mt-19'>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="shadow-md rounded-2xl border p-4 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{stat.title}</h3>
                  {stat.icon}
                </div>
                <div>
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home