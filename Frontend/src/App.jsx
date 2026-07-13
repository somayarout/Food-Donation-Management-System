import './App.css'
import { Outlet } from 'react-router'
import { Toaster } from 'react-hot-toast'
import MapContextProvider from './Contexts/MapContextProvider'
function App() {
  return (
    <>
      <MapContextProvider>
        <Outlet />
        <Toaster position="top-center" reverseOrder={false} />
      </MapContextProvider>
    </>
  )
}

export default App
