import { ArrowRight } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <div style={{background:"linear-gradient( #eef9fe, #edf7ff)"}} className=' w-full'>
        <div className='w-11/12 max-w-[1200px] px-6 mx-auto items-center md:items-start grid-cols-1 xl:grid grid-cols-[4.6fr_2.5fr_2.5fr_2fr] gap-x-8 py-20'>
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

                <p className='text-xs my-2'>Disclaimer: The RazorpayX powered Current Account and VISA corporate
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

            <div className='flex flex-col font-mullish'>
                <div className="flex flex-col space-y-4">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>BANKING PLUS</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">RazorpayX</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Current Accounts</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Payouts</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Payout Links</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Corporate Credit Card</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-1'>
                            <a href="#">View Live Demo</a>
                            <button className='bg-green-500 p-1.5 rounded-sm text-white ml-2 font-medium'>NEW</button>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>LENDING</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Razorpay Capital</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Instant Settlements</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Working Capital Loans</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Marketplace Instant Settlements</a>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>RISK & FRAUD</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Thirdwatch</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-1'>
                            <a href="#">PrePay CoD</a>
                            <button className='bg-green-500 p-1.5 rounded-sm text-white ml-2 font-medium'>NEW</button>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold uppercase'>
                            <span>Become a partner</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Refer and Earn</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Onboarding APIs</a>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>MORE</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Route</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Invoices</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Freelancer Payments</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">International</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Flash Checkout</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">UPI</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">ePOS</a>
                        </li> 
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Checkout Demo</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">RazorPayX Payroll</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className='flex flex-col font-mullish'>
                <div className="flex flex-col space-y-4">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>ACCEPT PAYMENTS</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Payment Gateway</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Payment Pages</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Payment Links</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">QR Codes</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Subscriptions</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Smart Collect</a>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>DEVELOPERS</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Docs</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Integrations</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">API Reference</a>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>RESOURCES</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Blog</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Customer Stories</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Events</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Chargeback Guide</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Settlement Guide</a>
                        </li>
                        
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold uppercase'>
                            <span>Solutions</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Education</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">E-commerce</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Saas</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">BFSI</a>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>FREE TOOLS</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">GST Calculator</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Online TDS payment</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-1'>
                            <a href="#">GST Number Search</a>
                            <button className='bg-green-500 p-1.5 rounded-sm text-white ml-2 font-medium'>NEW</button>
                        </li>  
                    </ul>
                </div>
            </div>

            <div className='flex flex-col font-mullish'>
                <div className="flex flex-col space-y-4">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>COMPANY</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">About Us</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-1'>
                            <a href="#">Careers</a>
                            <button className='bg-green-500 p-1.5 rounded-sm text-white ml-2 font-medium'>We're Hiring!</button>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Terms of Use</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Privacy Policy</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Grievance Redressal</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Responsible Disclosure</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Partners</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">White Papers</a>
                        </li>
                         <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Corporate Information</a>
                        </li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4 mt-2">
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold'>
                            <span>HELP & SUPPORT</span>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Support</a>
                        </li>
                        <li className='text-lightBlue500 font-bold hover:text-grayBlue transition-all duration-200 mt-2'>
                            <a href="#">Knowledge Base</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <ul>
                        <li className='font-mullish text-gray2 font-extrabold mt-2'>
                            <span>FIND US ONLINE</span>
                        </li>
                        <li className='flex gap-4 my-4'>
                            <img src="./facebook-icon.svg" alt="" />
                            <img src="./twitter-icon.svg" alt="" />
                            <img src="./instagram-icon.svg" alt="" />
                            <img src="./github-icon.svg" alt="" />
                            <img src="./linkedin-icon.svg" alt="" className='h-[25px]'/>
                        </li>
                         <li className='font-mullish text-gray2 font-extrabold'>
                            <span>REGD. OFFICE ADDRESS</span>
                        </li>

                         <li className='font-mullish text-gray2 font-extrabold my-4'>
                            <span>Razorpay Software Private Limited, <br />1st Floor, SJR Cyber,
                            <br />22 Laskar Hosur Road, Adugodi, <br />Bengaluru, 560030,
                            <br />Karnataka, India <br />CIN: U72200KA2013PTC097389</span>
                        </li>

                        <li className='font-mullish text-gray2 font-extrabold mt-8'>
                            <span>© Razorpay 2022</span>
                            <br />
                            <span>All Rights Reserved</span>
                        </li>
                    </ul>
                </div>
            </div>


        </div>
    </div>
  )
}

export default Footer