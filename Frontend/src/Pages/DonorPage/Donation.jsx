import React, { useState } from 'react'
import DonationForm from '../../Components/Donor/DonationForm'

function Donation() {
    const [stats, setStats] = useState({
        totalDonated: 150,
        pendingRequests: 3,
        completedPickups: 45
    });
    const handleDonationSubmit = (data) => {
        console.log('New donation:', data);
        setStats(prev => ({
            ...prev,
            totalDonated: prev.totalDonated + 1
        }));

        alert('Donation submitted successfully!');
    };
    return (
        <div>
            <section className="m-19">
                <DonationForm onSubmit={handleDonationSubmit} />
            </section>
        </div>
    )
}

export default Donation