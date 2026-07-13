import React, { useState } from 'react';
import Header from '../Components/Donor/Header.jsx';
import Footer from '../Components/Donor/Footer.jsx';
import { Outlet } from 'react-router';

function DonorPage() {
  const [activeTab, setActiveTab] = useState('Home');
  const [stats, setStats] = useState({
    totalDonated: 150,
    pendingRequests: 3,
    completedPickups: 45
  });
  
  const [requests, setRequests] = useState([
    { id: 1, receiver: 'John Doe', request: '5 kg of vegetables' },
    { id: 2, receiver: 'Jane Smith', request: '10 cooked meals' }
  ]);

  const handleDonationSubmit = (data) => {
    console.log('New donation:', data);
    // Here you would typically send the data to your backend
    setStats(prev => ({
      ...prev,
      totalDonated: prev.totalDonated + 1
    }));
    
    // Show success message
    alert('Donation submitted successfully!');
  };

  const handleAcceptRequest = (id) => {
    setRequests(prev => prev.filter(req => req.id !== id));
    setStats(prev => ({
      ...prev,
      pendingRequests: prev.pendingRequests - 1,
      completedPickups: prev.completedPickups + 1
    }));
    alert('Request accepted!');
  };

  const handleDeclineRequest = (id) => {
    setRequests(prev => prev.filter(req => req.id !== id));
    setStats(prev => ({
      ...prev,
      pendingRequests: prev.pendingRequests - 1
    }));
    alert('Request declined.');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Overview Section */}
        <Outlet/>
        
       
      </main>
      <Footer />
    </div>
  );
}

export default DonorPage;