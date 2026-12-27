import Navbar from "../components/Navbar"

const MainLayout = ({children}) => {
  return (
     <div className="min-h-screen bg-linear-to-br from-[#ed1460] to-[#f6a139]">
        <Navbar/>
        {children}
      
    </div>
  )
}

export default MainLayout
