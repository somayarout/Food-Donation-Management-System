import React, { useEffect, useState } from "react";
import { FiCheckCircle, FiUpload } from "react-icons/fi";
import { useAuthStore } from "../../Stores/useAuthStore.js";
import getLocation from "../../Utils/getLocation.js";
import mapContext from "../../Contexts/mapContext.js";


export default function Settings() {
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [mapData, setMapData] = useState({});
  const{map} = React.useContext(mapContext);


  useEffect(() => {
  const fetchLocation = async () => {
    if (map) {
      try {
        const data = await getLocation(map[0], map[1]);
        setMapData(data);
        console.log("Location data:", data);
      } catch (error) {
        console.error("Error fetching location:", error);
      }
    }
  };

  fetchLocation();
}, []);


  const { authUser,updateProfile } = useAuthStore();
  let verified = false;
  if (authUser) {
    verified = true;
  }

const handleProfileUpload = (e) => {
  const file = e.target.files[0];
  if (file) {
    setProfilePic(file);
  }
};

const handleSave = async (e) => {
  e.preventDefault();

  try {
    if (!profilePic && !password) return; 

    const data = new FormData();
    if (profilePic) {
      data.append("avatarImg", profilePic);
    }
    if (password) {
      data.append("password", password);
    }
    await updateProfile(data);
  } catch (err) {
    console.error("Error saving profile:", err);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8 space-y-8">
        <h2 className="text-2xl font-extrabold text-center mb-6">Settings</h2>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Profile & Name */}
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="flex flex-col justify-center items-center gap-2">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-green-200 shadow-lg">
                  {authUser.avatar ? (
                    <img
                      src={authUser.avatar}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-green-100 flex items-center justify-center text-green-400 text-4xl font-bold">
                      {authUser.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <label className="absolute bottom-0 right-0 bg-green-600 hover:bg-green-700 text-white p-2 rounded-full cursor-pointer shadow-lg">
                  <FiUpload />
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleProfileUpload}
                  />
                </label>
              </div>
              <div>
                {verified ? (
                  <span className="flex items-center  font-medium gap-0.5">
                    Verified <FiCheckCircle className="text-green-500 w-6 h-6" />
                  </span>
                ) : (
                  ""
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <div className="px-4 py-2 rounded-lg w-100 border">
                  {authUser.name}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="px-4 py-2 rounded-lg w-100 border">
                  {authUser.email}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="px-4 py-2 rounded-lg w-100 border">
                  {mapData.city} {mapData.state}, {mapData.country} 
                </div>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center bg-green-50 p-4 rounded-xl shadow-md">
            <h3 className="font-medium text-gray-700 mb-2">Your QR Code</h3>
            <div className="p-2 bg-white rounded-lg">
              <img src={authUser.qrCode} alt="qrCode" width={150} height={150} />
            </div>
          </div>
          {/* Change Password */}
          <div>
            <label className="block text-gray-700 mb-1 font-medium">
              Change Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="New Password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold shadow-lg transition duration-200"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}