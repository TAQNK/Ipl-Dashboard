import { Heart } from "lucide-react";
import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();
 
  return (
    <div className="h-16 flex justify-between px-4 sm:px-6 md:px-8 lg:px-10 bg-transparent absolute top-0 left-0 right-0 z-50">
      <div className=" flex items-center gap-2 sm:gap-4 p-1 sm:p-2 z-10 cursor-pointer" onClick={()=>navigate("/")}>
        <img src="./cricket-ball-transparent.svg" className="h-[50%]  sm:h-full" />
        <img src="./vector/isolated-monochrome-white.svg" className="h-[50%] sm:h-full" />
      </div>
      <div className=" h-full items-center flex items-center gap-2 sm:gap-4" >
        <a className=" shadow-2xl cursor-pointer  h-8 w-8 sm:h-10 sm:w-10 object-contain" href="https://github.com/TAQNK/Ipl-Dashboard">
          <img className="h-full" src="./company-icons/github.svg" />
        </a>
        <a className="h-[80%] shadow-2xl cursor-pointer h-8 w-8 sm:h-10 sm:w-10 object-contain" href="https://x.com/TanCoding">
          <img className="h-full" src="./company-icons/x.svg" />
        </a>
        <a
          className="bg-[#FAFAFA] flex gap-2 cursor-pointer shadow-2xl p-2 rounded-2xl font-[var(--font-ui)] text-lg font-semibold flex items-center outline-1 "
          href="https://tanishqpal.com"
        >
         <span className="hidden sm:inline">Connect</span>
          <Heart stroke="red" />
        </a>
      </div>
    </div>
  );
};

export default Navbar;


// px-10px
// // - 🩷 Pink — #ED1460
// font-[var(--font-display)]
// font-[var(--font-ui)]
// - 🟠 Orange — #F6A139
// - ⚪ Ball — #FAFAFA
