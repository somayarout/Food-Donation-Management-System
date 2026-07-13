import React from 'react';
import { Check, X, User } from 'lucide-react';
import { useFoodStore } from '../../Stores/useFoodStore.js';
import { use } from 'react';
import { useEffect } from 'react';
import { useAuthStore } from '../../Stores/useAuthStore';

const RequestsTable = ({ requests }) => {
  const { getDonorRequests,confirmation } = useFoodStore();
  const { authUser } = useAuthStore();
  useEffect(() => {
    const fetchRequests = async () => {
      await getDonorRequests(authUser._id);
    };
    fetchRequests();
  }
, []);
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Incoming Requests</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-4 px-2 text-sm font-semibold text-gray-700">Receiver</th>
              <th className="text-left py-4 px-2 text-sm font-semibold text-gray-700">Request</th>
              <th className="text-left py-4 px-2 text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {confirmation.map((request) => (
              <tr key={request._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-150">
                <td className="py-4 px-2">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center">
                      <img src={request.receiver.avatar} alt={request.foodName} className="h-10 w-10 rounded-full object-cover" />
                    </div>
                    <span className="font-medium text-gray-800">{request.receiver.name}</span>
                  </div>
                </td>
                <td className="py-4 px-2 text-gray-700">
                <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center">
                      <img src={request.imageUrl} alt={request.foodName} className=" h-16 w-26 object-cover rounded" />
                    </div>
                    <span className="font-medium text-gray-800">{request.foodName}</span>
                  </div>
                </td>
                <td className="py-4 px-2">
                  <div className="flex space-x-2">
                    <button
                      onClick=""
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-1 transform hover:scale-105"
                    >
                      <Check size={16} />
                      <span>Accept</span>
                    </button>
                    <button
                      onClick=""
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-1 transform hover:scale-105"
                    >
                      <X size={16} />
                      <span>Decline</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default RequestsTable;