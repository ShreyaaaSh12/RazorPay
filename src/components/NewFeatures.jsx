import { ChevronRight } from "lucide-react"

const NewFeatures = () => {
  return (
    <div className="w-full bg-white relative">
    <div className="w-11/12 max-w-270 mx-auto pt-4 px-2">
        <img src="./feature-section1-dottedrows.png" alt="Img" loading="lazy" className="absolute w-[233px] left-[600px] -top-[6rem] z-1" />
        <img src="./feature-section1-dottedrows.png" alt="Img" loading="lazy" className="absolute w-[233px] right-[13rem] -top-[6rem] -z-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-4">
            <div className=" flex items-center justify-center px-10 relative z-0">
                <h1 className="text-4xl text-deepBlue font-extrabold font-mullish leading-[3.375rem]">New in the
                    <span className="text-lightBlue"> Razorpay </span><br></br>
                    Product Suite
                </h1>
            </div>
            
            <div className="bg-[url(/instant-settlement-bg.svg)] bg-white w-full p-10 bg-no-repeat cursor-pointer max-h-[300px] flex flex-col relative z-2 hover:scale-105 transition-all duration-200 hover:bg-[url(/instant-settlement-bghover.svg)]">
                <img src="./razorpayXicon.svg" alt="" className="w-10 h-10 " />
               <h1 className="font-mullish text-2xl font-extrabold pt-4">Corporate Cards</h1>
                <p className="text-grayText font-mullish leading-normal py-3">Simplify your recurring, international and team expenses with savings on every spend. Save upto 10 lacs every month</p>
                <div className="flex group items-center cursor-pointer">
                    <a href="#" className="font-mullish leading-normal text-xl font-extrabold text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                    <ChevronRight className="text-lightBlue500 leading-normal font-extrabold group-hover:text-grayBlue transition-all duration-200"></ChevronRight>
                </div>
            </div>

            <div className="bg-[url(/instant-settlement-bg.svg)] w-full bg-white p-10 bg-no-repeat cursor-pointer max-h-[300px] flex flex-col hover:scale-105 transition-all duration-200 hover:bg-[url(/instant-settlement-bghover.svg)]">
                <img src="./razorpayXicon.svg" alt="" className="w-10 h-10 " />
               <h1 className="font-mullish text-2xl font-extrabold pt-4">Corporate Cards</h1>
                <p className="text-grayText font-mullish leading-normal py-3">Simplify your recurring, international and team expenses with savings on every spend. Save upto 10 lacs every month</p>
                <div className="flex group items-center cursor-pointer">
                    <a href="#" className="font-mullish leading-normal text-xl font-extrabold text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                    <ChevronRight className="text-lightBlue500 leading-normal font-extrabold group-hover:text-grayBlue transition-all duration-200"></ChevronRight>
                </div>
            </div>

            <div className="bg-[url(/instant-settlement-bg.svg)] w-full p-10 bg-no-repeat cursor-pointer max-h-[300px] flex flex-col hover:scale-105 transition-all duration-200 hover:bg-[url(/instant-settlement-bghover.svg)]">
                <img src="./razorpayXicon.svg" alt="" className="w-10 h-10 " />
               <h1 className="font-mullish text-2xl font-extrabold pt-4">Corporate Cards</h1>
                <p className="text-grayText font-mullish leading-normal py-3">Simplify your recurring, international and team expenses with savings on every spend. Save upto 10 lacs every month</p>
                <div className="flex group items-center cursor-pointer">
                    <a href="#" className="font-mullish leading-normal text-xl font-extrabold text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                    <ChevronRight className="text-lightBlue500 leading-normal font-extrabold group-hover:text-grayBlue transition-all duration-200"></ChevronRight>
                </div>
            </div>

            <div className="bg-[url(/instant-settlement-bg.svg)] w-full p-10 bg-no-repeat cursor-pointer max-h-[300px] flex flex-col hover:scale-105 transition-all duration-200 hover:bg-[url(/instant-settlement-bghover.svg)]">
                <img src="./razorpayXicon.svg" alt="" className="w-10 h-10 " />
               <h1 className="font-mullish text-2xl font-extrabold pt-4">Corporate Cards</h1>
                <p className="text-grayText font-mullish leading-normal py-3">Simplify your recurring, international and team expenses with savings on every spend. Save upto 10 lacs every month</p>
                <div className="flex group items-center cursor-pointer">
                    <a href="#" className="font-mullish leading-normal text-xl font-extrabold text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                    <ChevronRight className="text-lightBlue500 leading-normal font-extrabold group-hover:text-grayBlue transition-all duration-200"></ChevronRight>
                </div>
            </div>

            <div className="bg-[url(/instant-settlement-bg.svg)] w-full p-10 bg-no-repeat cursor-pointer max-h-[300px] flex flex-col hover:scale-105 transition-all duration-200 hover:bg-[url(/instant-settlement-bghover.svg)]">
                <img src="./razorpayXicon.svg" alt="" className="w-10 h-10 " />
               <h1 className="font-mullish text-2xl font-extrabold pt-4">Corporate Cards</h1>
                <p className="text-grayText font-mullish leading-normal py-3">Simplify your recurring, international and team expenses with savings on every spend. Save upto 10 lacs every month</p>
                <div className="flex group items-center cursor-pointer">
                    <a href="#" className="font-mullish leading-normal text-xl font-extrabold text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                    <ChevronRight className="text-lightBlue500 leading-normal font-extrabold group-hover:text-grayBlue transition-all duration-200"></ChevronRight>
                </div>
            </div>

        </div>
    </div>
</div>
  )
}

export default NewFeatures;