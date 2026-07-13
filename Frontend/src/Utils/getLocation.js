async function getLocation(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`
    );
    const data = await res.json();
    return data.address;
  } catch (error) {
    console.error("Error fetching location:", error);
    return "Unknown location";
  }
}

export default getLocation;