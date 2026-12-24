import { ArrowRight } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <div style={{background:"linear-gradient( #eef9fe, #edf7ff)"}} className=' w-full'>
        <div className='w-11/12 max-h-[1080px] mx-auto grid grid-cols-4 pt-20'>
            <div className='flex flex-col justify-between text-sm text-grayText font-bold font-mullish max-w-[300px]'>
                <img src="./logo-dark.svg" alt="" loading='lazy' className='h-[24px] w-[120px]'/>
                <p className='my-4'> Razorpay is the only payments solution in India that allows
          businesses to accept, process and disburse payments with its product
          suite. It gives you access to all payment modes including credit
          card, debit card, netbanking, UPI and popular wallets including
          JioMoney, Mobikwik, Airtel Money, FreeCharge, Ola Money and PayZapp.</p>

                <p className='my-2'> RazorpayX supercharges your business banking experience, bringing
          effectiveness, efficiency, and excellence to all financial
          processes. With RazorpayX, businesses can get access to
          fully-functional current accounts, supercharge their payouts and
          automate payroll compliance.</p>

                <p className='my-4'> Manage your marketplace, automate bank transfers, collect recurring
          payments, share invoices with customers and avail working capital
          loans - all from a single platform. Fast forward your business with
          Razorpay.</p>

                <p className='text-[0.625rem] my-2'>Disclaimer: The RazorpayX powered Current Account and VISA corporate
          credit card are provided by RBI licensed banks. Your RazorpayX
          powered account is provided by our partner bank, in accordance with
          RBI regulations. RazorpayX itself is not a bank and doesn't hold or
          claim to hold a banking license.</p>

                <h1 className='text-xl text-black mt-4 font-extrabold uppercase'>Subscribe to our<br></br>newsletter</h1>
                <form action="" className='relative mt-4'>
                    <input type="email" placeholder='Your email address' className='border-1 border-gray-300 bg-white w-[275px] py-3 px-2 outline-lightBlue focus:outline-lightBlue placeholder:text-sm py-2 rounded-sm transition-all duration-200' />
                    <button className='flex absolute h-[90%] left-[170px] top-1/2 -translate-y-1/2 z-10 font-mullish text-sm font-extrabold text-lightBlue300 rounded-sm items-center hover:text-lightBlue500 transition-all duration-200'>
                    <a href="#">Subscribe</a>
                    <ArrowRight></ArrowRight>
                    </button>
                </form>

                <div className='flex gap-4 mt-4'>
                    <img src="./footer-certificate-1.png" alt="" className='w-[92px] h-[40px]'/>
                    <img src="./footer-certificate-2.jpg" alt="" className='w-[122px] h-[80px]' />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer