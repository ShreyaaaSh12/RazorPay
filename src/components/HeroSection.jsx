
function HeroSection(){
    return(
        <section className="relative bg-deepBlue">
             <div className="flex mx-auto w-10/12  lg:flex-row flex-col items-center justify-center pt-0.5">
                <div className="flex flex-col gap-10 font-mullish max-w-100 justify-items-end">
                    <h1 className="text-white font-bold text-4xl leading-[1.2] font-mullish">Power your finance, grow your business</h1>
                    <div className="w-6 h-1 bg-greenLight"></div>
                    <p className="text-[18px] text-white opacity-70 leading-7 font-mullish"> Accept payments from customers. Automate payouts to vendors &
              employees. Never run out of working capital.</p>
                    <button className="text-white font-mullish bg-lightBlue font-extrabold w-37.5 py-4 px-3 rounded-sm hover:bg-lightBlue500 transition-all duration-200">Sign Up Now</button>
                </div>
                <div>
                    <img src="./hero-illustration.jpg" alt="Img" className="max-w-170" />
                </div>
             </div>
             <div className="absolute left-0 right-0 w-[101%] overflow-hidden">
                <img src="hero-shape.svg" alt="" className="w-full object-fill scale-x-100" />
             </div>
        </section>
    )
}

export default HeroSection;