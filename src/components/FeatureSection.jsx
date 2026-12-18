import { Check } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

function FeatureSection(){
    return(
        <section className="relative mt-[190px] overflow-hidden">
            <img src="./feature-section1-dottedrows.png" alt="Img" loading="lazy" width="233px" height="167px" className="absolute -top-[8rem] left-[10rem] inline-block -z-10" />
            <img src="./feature-section1-dottedrows.png" alt="Img" loading="lazy" width="233px" height="167px" className="absolute top-[3rem] right-8 inline-block rotate-180" />

            <div className="relative w-11/12 max-w-[1080px] mx-auto pt-4">
                <h1 className="font-extrabold font-mullish text-center text-2xl leading-[1.2]">Accept Payments with Razorpay Payment Suite</h1>
                <div className="w-6 h-1 bg-greenLight mx-auto mt-6"></div>

                <div className="w-full bg-white flex rounded-md relative p-10 py-12 min-h-[520px] border-gray-200 border-1 mt-6">
                    <div className="flex flex-col justify-between items-center w-full">
                        <h1 className="font-mullish font-extrabold text-[28px] leading-10 max-w-[500px]">Supercharge your business with the all‑powerful
                             <span className="text-lightBlue"> Payment Gateway</span>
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
                        <div class="flex items-center gap-4">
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
        </section>
    )
}

export default FeatureSection;