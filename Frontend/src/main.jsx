import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import PublicRoute from './Routes/PublicRoutes.jsx'
import ProtectedRoute from './Routes/ProtectedRoutes.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router';
import LandingPage from './Pages/LandingPage.jsx';
import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import RecieverPage from './Pages/RecieverPage.jsx'
import DonorPage from './Pages/DonorPage.jsx'
import Homed from './Pages/DonorPage/Home.jsx'
import Donation from './Pages/DonorPage/Donation.jsx'
import Request from './Pages/DonorPage/Request.jsx'
import Settingsd from './Pages/DonorPage/Settings.jsx'

import Homer from './Pages/RecieverPage/Home.jsx'
import AvailableFoods from './Pages/RecieverPage/AvailableFoods.jsx'
import MyRequest from './Pages/RecieverPage/MyRequest.jsx'
import Settingsr from './Pages/RecieverPage/Settings.jsx'


const router = createBrowserRouter(
  createRoutesFromElements([
    // PUBLIC ROUTES
    <Route element={<PublicRoute />} key="public">
      <Route path="/" element={<LandingPage />} />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
    </Route>,

    // PROTECTED ROUTES
    <Route element={<ProtectedRoute />} key="protected">
      <Route element={<App />}>

        {/* Donor Routes */}
        <Route path="donor" element={<DonorPage />}>
          <Route index element={<Homed />} />
          <Route path="donation" element={<Donation />} />
          <Route path="requests" element={<Request />} />
          <Route path="settings" element={<Settingsd />} />
        </Route>

        {/* Receiver Routes */}
        <Route path="receiver" element={<RecieverPage />}>
          <Route index element={<Homer />} />
          <Route path="availablefoods" element={<AvailableFoods/>} />
          <Route path="myrequests" element={<MyRequest />} />
          <Route path="settings" element={<Settingsr />} />
        </Route>

      </Route>
    </Route>
  ])
);
createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
