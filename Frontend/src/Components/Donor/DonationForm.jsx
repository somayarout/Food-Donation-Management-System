import React, { useState } from 'react';
import { Camera, Upload } from 'lucide-react';
import mapContext from '../../Contexts/mapContext.js';
import { useFoodStore } from '../../Stores/useFoodStore.js';

const DonationForm = ({ onSubmit }) => {
  const [foodName, setFoodName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [photo, setPhoto] = useState(null);
  const { map } = React.useContext(mapContext);
  const { createListing } = useFoodStore();


  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setPhoto(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
      const formData = new FormData();
      formData.append('foodName', foodName);
      formData.append('quantity', quantity);
      if (photo) formData.append('foodImg', photo);
      if (map) {
        const location = {
          type: "Point",
          coordinates: [map[1], map[0]],
        };
        formData.append("location", JSON.stringify(location));
      }
    await createListing(formData);

    setFoodName('');
    setQuantity('');
    setPhoto(null);
  } catch (error) {
    console.error("Error submitting donation:", error);
  }
};

return (
  <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
    <h2 className="text-2xl font-bold text-gray-800 mb-6">
      List Food for Donation
    </h2>

    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Food name */}
        <div>
          <label
            htmlFor="foodName"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Food Name
          </label>
          <input
            type="text"
            id="foodName"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            placeholder="e.g., Rice, Bread, Cooked Meals"
            required
          />
        </div>

        {/* Quantity */}
        <div>
          <label
            htmlFor="quantity"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Quantity
          </label>
          <input
            type="text"
            id="quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
            placeholder="e.g., 5 kg, 10 meals"
            required
          />
        </div>
      </div>



      {/* Upload Photo */}
      <div>
        <label
          htmlFor="photo"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Upload Photo
        </label>
        <div className="relative">
          <input
            type="file"
            id="photo"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor="photo"
            className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-400 transition-colors duration-200 flex items-center justify-center space-x-2 text-gray-600 hover:text-green-600"
          >
            <Camera size={20} />
            <span>{photo ? photo.name : 'Choose File'}</span>
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-[1.02] flex items-center justify-center space-x-2 shadow-lg"
      >
        <Upload size={20} />
        <span>Submit Donation</span>
      </button>
    </form>
  </div>
);
};

export default DonationForm;
