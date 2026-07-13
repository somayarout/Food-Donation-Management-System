import React, { useState } from 'react'
import { MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import { useEffect } from 'react';
import mapContext from '../../Contexts/mapContext.js';
import {useFoodStore} from '../../Stores/useFoodStore.js';



const customIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    iconSize: [35, 35],
    iconAnchor: [17, 35],
    popupAnchor: [0, -35],
});


const nearbyLocations = [
    { id: 1, name: "Place A", lat: 28.7041, lng: 77.1025 },
    { id: 2, name: "Place B", lat: 28.5355, lng: 77.3910 },
    { id: 3, name: "Place C", lat: 28.4595, lng: 77.0266 },
];
function AvailableFoods() {
    const {map} = React.useContext(mapContext);
    const {fetchAvailable,foods,bookFood} = useFoodStore();
    console.log(map);

    useEffect(() => {
        const fetchData = async () => {
            if (map) {
                await fetchAvailable(map[0], map[1]);
            }
        };
        fetchData();
    }, []);

   

   
    const handleRequestFood = async(foodName) => {
        await bookFood(foodName);
    };

    const [userLocation, setUserLocation] = useState(null);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation([position.coords.latitude, position.coords.longitude]);
                },
                (err) => {
                    console.error("Error getting location: ", err);
                    // fallback to default location if user denies
                    setUserLocation([28.6139, 77.209]); // New Delhi
                }
            );
        }
    }, []);

    return (
        <div className="flex flex-col lg:flex-row gap-6">
            {/* Left side — Food list */}
            <div className="w-full lg:w-1/2 pr-2">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Available Food Near You</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-[500px] overflow-y-auto">
                    {foods.map((food) => (
                        <div
                            key={food._id}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
                        >
                            <img
                                src={food.imageUrl}
                                alt={food.foodName}
                                className="w-full h-38 object-cover"
                            />
                            <div className="p-5">
                                <h3 className="text-xl font-bold mb-3 text-gray-800">{food.foodName}</h3>
                                <div className="flex items-center gap-2 text-gray-600 mb-2">
                                    <MapPin size={16} />
                                    <span className="text-sm">Within 7 km range</span>
                                </div>
                                <p className="text-gray-700 mb-4">{food.donor.name}</p>
                                <button
                                    onClick={() => handleRequestFood(food._id)}
                                    className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors"
                                >
                                    Request Food
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right side — Map */}
            <div className="w-full lg:w-1/2">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Nearby Food in your location</h2>
                {userLocation ? (
                    <MapContainer
                        center={userLocation}
                        zoom={10}
                        style={{ height: "500px", width: "100%", borderRadius: "12px" }}
                    >
                        <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution="&copy; OpenStreetMap contributors"
                        />

                        {/* User location */}
                        <Marker position={userLocation} icon={customIcon}>
                            <Popup>Your Location</Popup>
                        </Marker>

                        {/* Nearby markers */}
                        {nearbyLocations.map((loc) => (
                            <Marker key={loc.id} position={[loc.lat, loc.lng]} icon={customIcon}>
                                <Popup>{loc.name}</Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                ) : (
                    <div>Loading map...</div>
                )}
            </div>
        </div>

    )
}

export default AvailableFoods