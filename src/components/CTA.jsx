import React from 'react'
import { Check } from 'lucide-react'

const CTA = () => {
  return (
    <div className="w-full bg-no-repeat relative bg-cover bg-[url('/CTABg.svg')] min-h-[600px]">
        <div className='w-11/12 max-w-[1080px] mx-auto relative flex justify-between items-center pt-36'>
            <div className='flex flex-col'>
                <h2 className='font-mullish font-extrabold text-white leading-normal text-2xl'>Supercharge your business with Razorpay</h2>
                <div className='h-1 w-6 mt-4 bg-greenLight'></div>
                <p className='font-mullish mt-4 font-bold text-white max-w-[450px]'>Sign up now to experience the future of payments and offer your customers the best checkout experience.</p>
                <ul className='flex gap-x-6 max-w-[600px] font-bold space-y-1 mt-10 text-white flex-wrap'>
                    <li className='flex font-mullish'>
                        <Check className='text-greenLight'></Check>
                        <span>Quick Onboarding</span>
                    </li>

                    <li className='flex font-mullish'>
                        <Check className='text-greenLight'></Check>
                        <span>Access to entire product suite</span>
                    </li>

                    <li className='flex font-mullish'>
                        <Check className='text-greenLight'></Check>
                        <span>API access</span>
                    </li>

                    <li className='flex font-mullish'>
                        <Check className='text-greenLight'></Check>
                        <span>24x7 support</span>
                    </li>

                </ul>
                <button className='bg-white mt-10 text-lightBlue300 rounded-sm font-bold font-mullish hover:text-lightBlue500 transition-all duration-200 w-[120px] py-3 px-2'>Sign Up →</button>
            </div>
            <div>
                <img src="./ctaImg.svg" alt="" className='hidden lg:block w-[240px] h-[282px]'/>
            </div>
        </div>

    </div>
  )
}

export default CTA