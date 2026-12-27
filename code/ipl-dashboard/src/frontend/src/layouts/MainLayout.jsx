import { Outlet } from "react-router"
import Navbar from "../components/Navbar"

const MainLayout = () => {
  return (
     <div className="min-h-screen bg-linear-to-br from-[#ed1460] to-[#f6a139]">
        <Navbar/>
        <Outlet/>
      
    </div>
  )
}

export default MainLayout
