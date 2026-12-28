import { Check,ChevronRight} from 'lucide-react'

function FeatureSection2(){
    return(
         <div className="bg-[url('/feature-section-2BG.svg')] bg-no-repeat bg-cover pt-[10rem] pb-[350px] mt-14 overflow-x-hidden">
            <div className="max-w-[1080px] w-10/12 pt-4 mx-auto relative">
                <h1 className="font-mullish text-white font-extrabold text-center text-2xl leading-[1.2]">Explore Razorpay Business Banking</h1>
                <div className="w-6 h-1 bg-greenLight mx-auto mt-4 mb-6"></div>
                <div className="w-full min-h-[440px] flex flex-col relative ">
                    <img src="./x-flame-1.png" alt=""loading='lazy' className="absolute -top-[142px] -left-[140px] w-[200px]" />
                    <img src="x-flame-2.png" alt="" loading='lazy' className="absolute top-[150px] -right-[180px] w-[200px]" />

                    <div className="w-full flex rounded-md bg-[#181c2e] relative mt-10 p-10 py-12 min-h-[480px] border-deepBlueHead border-1 mt-6">
                    <div className="flex flex-col justify-between w-full gap-2">
                        <h1 className="font-mullish font-extrabold text-[28px] text-white leading-10 max-w-[500px]">Manage your company’s finances with 
                            <img src="./razorpayX.svg" alt="Img" loading='lazy' width="168px" height="32px" className='inline'/>
                             <span className="text-greenLight"> Business Banking </span>
                        </h1>
                        <ul className="space-y-2 text-white">
                            <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>Open a fully digital current account</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>Automate payables & compliment payments</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>Simplify and track spends with Corporate cards</span>
                            </li>
                             <li className="flex items-center font-mullish space-x-2">
                                 <Check className="text-greenLight" size={18} />
                                <span>View financial insights at a glance</span>
                            </li>
                        </ul>
                        <div className="flex items-center gap-4">
                            <div className="flex">
                            <button className="font-mullish font-extrabold px-3 py-3.5 bg-lightBlue text-white rounded-md text-left hover:bg-lightBlue500 transition-all duration-200 w-[150px]">Sign Up</button>
                            <div className="bg-greenLight absolute w-12 h-[55px] text-3xl flex justify-center items-center left-30 z-[100] skew-x-[20deg] text-white font-extrabold">→</div>
                            </div>
                            <div className="cursor-pointer flex items-center group">
                                <a href="" className="font-extrabold font-mullish text-lightBlue500 group-hover:text-grayBlue transition-all duration-200">Know More</a>
                                <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                            </div>
                        </div>
                    </div>
                    <div>
                        <img src="/buisness-banking.png" alt="" loading='lazy' className='w-[1080px] hidden lg:block'/>
                    </div>
                </div>
               </div>
                           <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-[1080px] mx-auto gap-5 mt-10">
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
                      fill="#181c2e"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold text-2xl leading-[1.2] text-white">Payment Links</h1>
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
                      fill="#181c2e"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold leading-[1.2] text-2xl text-white">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 group items-center cursor-pointer mt-6">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>

            <div className="w-full min-h-[15rem] relative cursor-pointer ">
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
                      fill="#181c2e"
                ></path>
                  </svg>
                <div className='absolute pl-5 pr-8 py-6 flex w-full h-full flex-col z-[100] justify-between'>
                    <h1 className="font-mullish font-[1.375rem] font-extrabold text-2xl leading-[1.2] text-white">Payment Links</h1>
                    <p className='font-mullish mt-4 text-grayText'> Share payment link via an email, SMS, messenger, chatbot etc. and get paid immediately</p>
                    <div className="flex gap-4 mt-6 group items-center cursor-pointer">
                        <a href="" className='font-mullish font-extrabold text-lightBlue group-hover:text-grayBlue transition-all duration-200'>Know More</a>
                        <ChevronRight className='text-lightBlue500 h-5 w-5  group-hover:text-grayBlue transition-all duration-200' />
                    </div>
                </div>
            </div>
        </div>
        
        <div className="flex items-center justify-between mt-24 border-slate-400 border-2 mb-24 gap-y-6 relative rounded-md p-8">
            <p className="font-mullish text-white text-xl"> Check out the live demo to learn how RazorpayX works.
                <span className='font-extrabold'> No sign-up required!</span>
            </p>
            <div className="flex">
            <button className="font-mullish font-extrabold px-3 py-3.5 bg-lightBlue text-white rounded-md text-left hover:bg-lightBlue500 transition-all duration-200 w-[230px]">Check out the demo</button>
            <div className="bg-greenLight absolute w-12 h-[55px] text-3xl flex justify-center items-center right-10 z-[100] skew-x-[20deg] text-white font-extrabold">→</div>
            </div>
        </div> 
         </div>
        </div>
    )
}

export default FeatureSection2;