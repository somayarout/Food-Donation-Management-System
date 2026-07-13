import React, { useState } from 'react'
import Header from '../Components/Reciever/Header';
import Footer from '../Components/Reciever/Footer';
import { Outlet } from 'react-router';



function RecieverPage() {
    const [activeTab, setActiveTab] = useState('Home');
    return (
        <div className="min-h-screen bg-gray-50">
            <Header activeTab={activeTab} onTabChange={setActiveTab} />

            <main className="m-19 px-6 py-8 h-[50%]">
                {/* Overview Section */}
                <Outlet/>
            </main>
            <Footer />
        </div>
    )
}

export default RecieverPage