import { Check } from 'lucide-react'
import { ChevronRight } from 'lucide-react'

function FeatureSection(){
    return(
        <section className="relative mt-[190px] overflow-hidden">
            <img src="./feature-section1-dottedrows.png" alt="Img" loading="lazy" width="233px" height="167px" className="absolute -top-[8rem] left-[10rem] inline-block -z-10" />
            <img src="./feature-section1-dottedrows.png" alt="Img" loading="lazy" width="233px" height="167px" className="absolute top-[3rem] right-8 inline-block rotate-180" />

            <div className="relative hidden md:block w-11/12 max-w-[1080px] mx-auto pt-4">
                <h1 className="font-extrabold block md:hidden font-mullish text-center text-2xl leading-[1.2]">Explore RazorPay Payment Suite</h1>
                <h1 className="font-extrabold hidden md:block font-mullish text-center text-2xl leading-[1.2]">Accept Payments with Razorpay Payment Suite</h1>
                <div className="w-6 h-1 bg-greenLight mx-auto mt-6"></div>

                <div className="w-full bg-white flex rounded-md relative p-10 py-12 min-h-[520px] border-gray-200 border-1 mt-6">
                    <div className="flex flex-col justify-between w-full">
                        <h1 className="font-mullish font-extrabold text-[28px] leading-10 max-w-[500px]">Supercharge your business with the all‑powerful
                             <span className="text-lightBlue"> Payment Gateway</span>
                        </h1>
                        <ul className="space-y-2 ">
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
                        <div className="flex flex-col-reverse md:flex-row items-center gap-4">
                            <button className="font-mullish w-full md:w-fit font-extrabold px-3 py-5 bg-lightBlue text-white rounded-md hover:bg-lightBlue500 transition-all duration-200">Sign Up Now →</button>
                            <div className="cursor-pointer flex md:items-center group">
                                <a href="" className="font-extrabold font-mullish text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                                <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                            </div>
                        </div>
                    </div>
                    <div className='hidden md:block'>
                        <img src="./payment-suite.png" alt="" />
                    </div>
                </div>
            </div>
            <div className="w-full min-h-[15rem] block md:hidden cursor-pointer">
                    <img src="./payment-link-icon.svg" alt="Img" className='absolute bg-lightBlue right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200' />
                       <svg
                      viewBox="0 0 349.32501220703125 225"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200"
                      style={{strokeOpacity: 0.15}}
                       >
                <path
                      d="m 0 6 
                  a 6 6 0 0 1 6 -6 
                  h 250.32501220703125 
                  a 16 16 0 0 1 11 5 
                  l 77 77 
                  a 16 16 0 0 1 5 11 
                  v 126 
                  a 6 6 0 0 1 -6 6 
                  h -337.32501220703125 
                  a 6 6 0 0 1 -6 -6 
                  z"
                      fill="#fff"
                ></path>
                  </svg>
                <div className="relative z-10 block md:hidden w-11/12 max-w-[1080px] mx-auto pt-4">
                <h1 className="font-extrabold block md:hidden font-mullish text-center text-2xl leading-[1.2]">Explore RazorPay Payment Suite</h1>
                <h1 className="font-extrabold hidden md:block font-mullish text-center text-2xl leading-[1.2]">Accept Payments with Razorpay Payment Suite</h1>
                <div className="w-6 h-1 bg-greenLight mx-auto mt-6"></div>

                <div className="w-full bg-white flex rounded-md relative p-10 py-12 mt-6">
                    <div className="flex flex-col justify-between w-full">
                        <h1 className="font-mullish font-extrabold text-[28px] leading-10 max-w-[500px]">Supercharge your business with the all‑powerful
                             <span className="text-lightBlue"> Payment Gateway</span>
                        </h1>
                        <ul className="space-y-2 ">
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
                        <div className="flex flex-col-reverse md:flex-row items-center gap-4">
                            <button className="font-mullish w-full md:w-fit font-extrabold px-3 py-5 bg-lightBlue text-white rounded-md hover:bg-lightBlue500 transition-all duration-200">Sign Up Now →</button>
                            <div className="cursor-pointer flex md:items-center group">
                                <a href="" className="font-extrabold font-mullish text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                                <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                            </div>
                        </div>
                    </div>
                    <div className='hidden md:block'>
                        <img src="./payment-suite.png" alt="" />
                    </div>
                </div>
            </div>
            </div>
            
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-[1080px] mx-auto gap-5 mt-10">
                <div className="w-full min-h-[15rem] relative cursor-pointer">
                    <img src="./payment-link-icon.svg" alt="Img" className='absolute bg-lightBlue right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200' />
                       <svg
                      viewBox="0 0 349.32501220703125 225"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200"
                      style={{strokeOpacity: 0.15}}
                       >
                <path
                      d="m 0 6 
                  a 6 6 0 0 1 6 -6 
                  h 250.32501220703125 
                  a 16 16 0 0 1 11 5 
                  l 77 77 
                  a 16 16 0 0 1 5 11 
                  v 126 
                  a 6 6 0 0 1 -6 6 
                  h -337.32501220703125 
                  a 6 6 0 0 1 -6 -6 
                  z"
                      fill="#fff"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold text-2xl leading-[1.2] text-deepBlueHead">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 group items-center cursor-pointer mt-6">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>

            <div className="w-full min-h-[15rem] relative cursor-pointer">
                    <img src="./payment-link-icon.svg" alt="Img" className='absolute bg-lightBlue right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200' />
                       <svg
                      viewBox="0 0 349.32501220703125 225"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200"
                      style={{strokeOpacity: 0.15}}
                       >
                <path
                      d="m 0 6 
                  a 6 6 0 0 1 6 -6 
                  h 250.32501220703125 
                  a 16 16 0 0 1 11 5 
                  l 77 77 
                  a 16 16 0 0 1 5 11 
                  v 126 
                  a 6 6 0 0 1 -6 6 
                  h -337.32501220703125 
                  a 6 6 0 0 1 -6 -6 
                  z"
                      fill="#fff"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold leading-[1.2] text-2xl text-deepBlueHead">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 group items-center cursor-pointer mt-6">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>

            <div className="w-full min-h-[15rem] relative cursor-pointer">
                    <img src="./payment-link-icon.svg" alt="Img" className='absolute bg-lightBlue right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200' />
                       <svg
                      viewBox="0 0 349.32501220703125 225"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200"
                      style={{strokeOpacity: 0.15}}
                       >
                <path
                      d="m 0 6 
                  a 6 6 0 0 1 6 -6 
                  h 250.32501220703125 
                  a 16 16 0 0 1 11 5 
                  l 77 77 
                  a 16 16 0 0 1 5 11 
                  v 126 
                  a 6 6 0 0 1 -6 6 
                  h -337.32501220703125 
                  a 6 6 0 0 1 -6 -6 
                  z"
                      fill="#fff"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold text-2xl leading-[1.2] text-deepBlueHead">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 mt-6 group items-center cursor-pointer">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>

            <div className="w-full min-h-[15rem] relative cursor-pointer">
                    <img src="./payment-link-icon.svg" alt="Img" className='absolute bg-lightBlue right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200' />
                       <svg
                      viewBox="0 0 349.32501220703125 225"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200"
                      style={{strokeOpacity: 0.15}}
                       >
                <path
                      d="m 0 6 
                  a 6 6 0 0 1 6 -6 
                  h 250.32501220703125 
                  a 16 16 0 0 1 11 5 
                  l 77 77 
                  a 16 16 0 0 1 5 11 
                  v 126 
                  a 6 6 0 0 1 -6 6 
                  h -337.32501220703125 
                  a 6 6 0 0 1 -6 -6 
                  z"
                      fill="#fff"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] text-2xl font-extrabold leading-[1.2] text-deepBlueHead">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 mt-6 group items-center cursor-pointer">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>

            <div className="w-full min-h-[15rem] relative cursor-pointer">
                    <img src="./payment-link-icon.svg" alt="Img" className='absolute bg-lightBlue right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200' />
                       <svg
                      viewBox="0 0 349.32501220703125 225"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200"
                      style={{strokeOpacity: 0.15}}
                       >
                <path
                      d="m 0 6 
                  a 6 6 0 0 1 6 -6 
                  h 250.32501220703125 
                  a 16 16 0 0 1 11 5 
                  l 77 77 
                  a 16 16 0 0 1 5 11 
                  v 126 
                  a 6 6 0 0 1 -6 6 
                  h -337.32501220703125 
                  a 6 6 0 0 1 -6 -6 
                  z"
                      fill="#fff"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold text-2xl leading-[1.2] text-deepBlueHead">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 mt-6 group items-center cursor-pointer">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>

            <div className="w-full min-h-[15rem] relative cursor-pointer">
                    <img src="./payment-link-icon.svg" alt="Img" className='absolute bg-lightBlue right-3 top-3 w-12 h-12 rounded-full z-[8] transition-all duration-200' />
                       <svg
                      viewBox="0 0 349.32501220703125 225"
                      xmlns="http://www.w3.org/2000/svg"
                      preserveAspectRatio="none"
                      className="stroke-1 stroke-[#818597] h-full w-full absolute z-[9] transition-all duration-200"
                      style={{strokeOpacity: 0.15}}
                       >
                <path
                      d="m 0 6 
                  a 6 6 0 0 1 6 -6 
                  h 250.32501220703125 
                  a 16 16 0 0 1 11 5 
                  l 77 77 
                  a 16 16 0 0 1 5 11 
                  v 126 
                  a 6 6 0 0 1 -6 6 
                  h -337.32501220703125 
                  a 6 6 0 0 1 -6 -6 
                  z"
                      fill="#fff"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold text-2xl leading-[1.2] text-deepBlueHead">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 mt-6 group items-center cursor-pointer">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>

            </div> 
        </section>
    )
}

export default FeatureSection;