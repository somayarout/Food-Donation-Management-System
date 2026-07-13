import React, { useEffect, useState } from 'react'
import { useFoodStore } from '../../Stores/useFoodStore';
import {useAuthStore} from '../../Stores/useAuthStore.js';
function MyRequests() {
  const {getReceiverRequests,request} = useFoodStore();
  const {authUser} = useAuthStore();
    
  useEffect(() => { 
    const fetchRequests = async () => {
      await getReceiverRequests(authUser._id); // Replace with actual foodId
      console.log(request);
    };
    fetchRequests();
  }, []);

    return (
        <div className="bg-white rounded-lg shadow-md p-6 max-w-1/2 mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">My Requests</h2>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Food</th>
                            <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Donor</th>
                            <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Status</th>
                            <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Image</th>
                            <th className="text-left py-3 px-2 text-sm font-semibold text-gray-700">Quantity</th>
                        </tr>
                    </thead>
                    <tbody>
                        {request.map((r) => (
                            <tr key={r.id} className="border-b last:border-b-0">
                                <td className="py-3 px-2 text-sm text-gray-800">{r.foodName}</td>
                                <td className="py-3 px-2 text-sm text-gray-800">{r.donor.name}</td>
                                <td className="py-3 px-2">
                                    <span className="inline-block bg-yellow-400 text-gray-900 text-xs font-semibold px-3 py-1 rounded-full">
                                        {r.status}
                                    </span>
                                </td>
                                <td className="py-3 px-2 text-sm text-gray-800">
                                    <img src={r.imageUrl} alt={r.foodName} className="h-16 w-27 object-cover rounded" />
                                </td>
                                <td className="py-3 px-2 text-sm text-gray-800">
                                    {r.quantity}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default MyRequests