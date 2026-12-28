import { ChevronRight,ChevronLeft } from "lucide-react"
const TestimonialSection = () => {
  return (
    <div className="w-full relative">
        <div className="w-11/12 max-w-[1300px] mx-auto relative py-20">
            <img src="./feature-section1-dottedrows.png" alt="" className="absolute w-[200px] top-[8rem] left-[5rem] -z-10" />
            <h1 className="font-mullish font-extrabold leading-normal text-xl text-deepBlueHead mx-auto text-center">An Experience<br></br>
            People Love to talk about</h1>
            <div className="bg-greenLight h-1 w-6 mt-4 mx-auto"></div>

            <div className="flex flex-col xl:flex-row justify-between gap-x-6 mt-20 items-center">
                <div className="hidden xl:flex justify-center items-center mr-8">
                    <button className="bg-[#f4f8ff] rounded-full w-[75px] h-[75px] flex justify-center items-center">
                    <ChevronLeft className="bg-[#f4f8ff] text-grayText w-[65%] h-[65%] rounded-full mix-blend-multiply" strokeWidth={3}>
                    </ChevronLeft>
                    </button>
                </div>
                <img src="./testimonial.jpg" alt="" loading="lazy" className="rounded-xl w-[320px] h-[320px]" />
                <div className="max-w-[400px] flex flex-col">
                    <img src="./quotes.svg" alt="" className="w-[35px] h-[40px] -mb-2"/>
                    <h2 className="font-mullish text-3xl font-extralight">Readymade Closed Wallet Solution For Quick Refunds</h2>
                    <a href="#" className="italic underline text-grayText">Learn More</a>
                    <h2 className="font-extrabold font-mullish text-2xl">Lorem Ipsum</h2>
                    <p className="font-mullish font-medium">CEO, XYZ Engineering Company</p>
                    <img src="./fake-company-logo.png" alt="" className="w-[80px] h-[40px]" />
                </div>
                <div className="hidden xl:flex justify-center items-center ">
                    <button className="bg-[#f4f8ff] rounded-full w-[75px] h-[75px] flex justify-center items-center">
                    <ChevronRight className="bg-[#f4f8ff] text-grayText w-[65%] h-[65%] rounded-full mix-blend-multiply" strokeWidth={3}>
                    </ChevronRight>
                    </button>
                </div>
            </div>

            <div className="flex flex-row items-center justify-center space-x-2 mt-40 pl-7">
                <div className="bg-gray-300 rounded-full h-[10px] w-[10px]"></div>
                <div className="bg-lightBlue300 rounded-full h-[10px] w-[10px]"></div>
                <div className="bg-gray-300 rounded-full h-[10px] w-[10px]"></div>
                <div className="bg-gray-300 rounded-full h-[10px] w-[10px]"></div>
                <div className="bg-gray-300 rounded-full h-[10px] w-[10px]"></div>
                <div className="bg-gray-300 rounded-full h-[10px] w-[10px]"></div>
            </div>
        </div>
    </div>
  )
}

export default TestimonialSection