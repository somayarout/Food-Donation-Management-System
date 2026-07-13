import React, { useContext, useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";


const DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});
L.Marker.prototype.options.icon = DefaultIcon;

function SetViewOnLocation({ coords }) {
    const map = useMap();
    if (coords) {
        map.setView(coords, 13);
    }
    return null;
}


export default function MapWithUserLocation() {
    const [position, setPosition] = useState(null);
    

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    setPosition([pos.coords.latitude, pos.coords.longitude])    
                },
                (err) => {
                    console.error("Error getting location:", err);
                    // fallback: New Delhi
                    setPosition([28.6139, 77.2090]);
                }
            );
        } else {
            console.error("Geolocation not supported");
            setPosition([28.6139, 77.2090]);
        }
    }, []);

    return (
        <div className="mt-13 overflow-hidden">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Location</h1>
            <MapContainer
                center={position || [28.6139, 77.2090]}
                zoom={13}
                style={{ height: "500px", width: "100%" }}
                className="shadow-xl rounded-2xl"
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; OpenStreetMap contributors'
                />

                {position && (
                    <Marker position={position}>
                        <Popup>
                            📍 You are here! <br />
                            Lat: {position[0].toFixed(4)}, Lng: {position[1].toFixed(4)}
                        </Popup>
                    </Marker>
                )}

                <SetViewOnLocation coords={position} />
            </MapContainer>
        </div>
    );
}
