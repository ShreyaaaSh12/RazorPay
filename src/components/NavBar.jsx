
function NavBar(){
    return(
        <nav className="bg-deepBlue">
            <div className="relative w-270 flex mx-auto items-center justify-around">
            <a href="/" className="cursor-pointer py-7 pr-7"><img src="./logo.svg" alt="Img" width="125px" height="30px" /></a>
            <ul className="lg:flex gap-6 hidden">

                <li className="py-7 text-white font-mulish cursor-pointer hover:text-lightBlue transition-all duration-200 relative group">
                    <a href="#">Payments</a>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-lightBlue opacity-0 group-hover:opacity-100 transition-all duration-200"></div>
                </li>

                <li className="py-7 text-white font-mulish cursor-pointer hover:text-lightBlue transition-all duration-200 relative group">
                    <a href="#">Banking</a>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-lightBlue opacity-0 group-hover:opacity-100 transition-all duration-200"></div>
                </li>

                <li className="py-7 text-white font-mulish cursor-pointer hover:text-lightBlue transition-all duration-200 relative group">
                    <a href="#">Corporate Card</a>
                </li>

                <li className="py-7 text-white font-mulish cursor-pointer hover:text-lightBlue transition-all duration-200 relative group">
                    <a href="#">Payroll</a>
                </li>

                <li className="py-7 text-white font-mulish cursor-pointer hover:text-lightBlue transition-all duration-200 relative group">
                    <a href="#">Resources</a>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-lightBlue opacity-0 group-hover:opacity-100 transition-all duration-200"></div>
                </li>

                <li className="py-7 text-white font-mulish cursor-pointer hover:text-lightBlue transition-all duration-200 relative group">
                    <a href="#">Support</a>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-lightBlue opacity-0 group-hover:opacity-100 transition-all duration-200"></div>
                </li>

                <li className="py-7 text-white font-mulish cursor-pointer hover:text-lightBlue transition-all duration-200 relative group">
                    <a href="#">Pricing</a>
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-lightBlue opacity-0 group-hover:opacity-100 transition-all duration-200"></div>
                </li>
            </ul>
            <div className="gap-4 pl-10 hidden lg:flex">
                <img src="./india-flag.svg" alt="Img" height="30px" />
                <button className="px-5 py-3 font-mullish text-white border-lightBlue border text-sm rounded-sm font-bold">Log in</button>
                <button className="bg-white px-4 py-2 rounded-sm font-bold font-mullish text-lightBlue300 hover:text-lightBlue500 transition-all duration-200">Sign up →</button>            
            </div>
            </div>
        </nav>
    )
}

export default NavBar;