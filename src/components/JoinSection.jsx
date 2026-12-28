
const JoinSection = () => {
  return (
    <div className='w-full bg-[#f5f8fe] relative -z-[100] pt-40 pb-12 -mt-[200px]'>
        <div className='w-11/12 max-w-[1080px] flex flex-col md:flex-row mx-auto'>
            <div className='flex flex-col justify-center w-full md:max-w-[calc(100%-500px)] '>
                <h1 className="font-mullish text-2xl font-extrabold leading-normal text-deepBlueHead">Join the 50,00,000+ businesses using Razorpay</h1>
                <div className='bg-greenLight h-1 w-6 mb-10 my-4'></div>
                <p className='font-mullish opacity-80'>We make it easier for you to focus on building great products while we work on simplifying your payments. Become one of us by joining thousands of our happy users and simplify the online payment experience for your customers</p>
                <p className='font-mullish mt-4 opacity-80'>Focus on your business while we handle the complexities of payments for you.</p>
            </div>

            <div className='h-[500px] w-[500px] relative overflow-y-hidden mx-auto'>
                <div style={{background:"linear-gradient(180deg, #f4f8ff, #fff0)"}} className="w-full absolute top-0 h-[150px] z-50"></div>
                <img src="./comanies.png" alt="" className='relative animate-move' />
                <div style={{background: "linear-gradient(0deg, #f4f8ff, #fff0)"}} className="w-full absolute bottom-0 z-50 h-[150px]"></div>
            </div>
        </div>
    </div>
  )
}

export default JoinSection