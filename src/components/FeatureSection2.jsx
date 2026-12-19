import { Check } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

function FeatureSection2(){
    return(
         <div className="bg-[url('/feature-section-2BG.svg')] bg-no-repeat bg-cover pt-[10rem] pb-[350px] mt-14 overflow-x-hidden">
            <div className="max-w-[1080px] w-10/12 pt-4 mx-auto relative">
                <h1 className="font-mullish text-white font-extrabold text-center text-2xl leading-[1.2]">Explore Razorpay Business Banking</h1>
                <div className="w-6 h-1 bg-greenLight mx-auto mt-4 mb-6"></div>
                <div className="w-full min-h-[440px] flex flex-col relative ">
                    <img src="./x-flame-1.png" alt=""loading='lazy' className="absolute -top-[142px] -left-[140px] w-[200px]" />
                    <img src="x-flame-2.png" alt="" loading='lazy' className="absolute top-[150px] -right-[180px] w-[200px]" />

                    <div className="w-full flex rounded-md bg-[#181c2e] relative p-10 py-12 min-h-[520px] border-deepBlueHead border-1 mt-6">
                    <div className="flex flex-col justify-between items-center w-full">
                        <h1 className="font-mullish font-extrabold text-[28px] text-white leading-10 max-w-[500px]">Manage your company’s finances with 
                            <img src="./logo.svg" alt="Img" loading='lazy' width="168px" height="32px" className='inline'/>
                             <span className="text-greenLight"> Business Banking </span>
                        </h1>
                        <ul className="space-y-2">
                            <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>100+ Payment Methods</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>Industry Leading Success Rate</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>Superior Checkout Experience</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>Easy to Integrate</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>Instant Settlements from day 1</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>In-depth Reporting and Insights</span>
                            </li>
                        </ul>
                        <div className="flex items-center gap-4">
                            <button className="font-mullish font-extrabold px-3 py-5 bg-lightBlue text-white rounded-md hover:bg-lightBlue500 transition-all duration-200">Sign Up Now →</button>
                            <div className="cursor-pointer flex items-center group">
                                <a href="" className="font-extrabold font-mullish text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                                <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                            </div>
                        </div>
                    </div>
                    <div>
                        <img src="./payment-suite.png" alt="" />
                    </div>
                </div>

                </div>
            </div>
        </div>
    )
}

export default FeatureSection2;