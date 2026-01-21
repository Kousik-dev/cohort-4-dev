

const Signup = () => {
  return (
    
    <div className='flex flex-col min-h-screen'>

        <div className='flex justify-center font-bold pt-10'>11ElevenLabs</div>

        <div className='flex flex-col justify-center items-center flex-1 gap-8'>
           <div className='text-2xl font-extrabold'>Create an account</div>

            <div className='bg-gray-50 px-4 py-3 border border-gray-100 rounded-lg w-100 flex items-center justify-start gap-3'>
              <img src="../assets/image.png" alt="Google" height={24} width={24} />
              <span className='flex-1 text-center'>Signup with Google</span>
            </div>
          

           <div className='w-125 h-px bg-gray-300'></div>

         
           <div className="flex flex-col justify-start gap-2">
                <label className="font-medium">Email</label>
                <input type="text" className="px-4 py-2 border border-gray-500 rounded-lg w-100"></input>
                <lable className="font-medium">Password</lable>
                <input type="text" className="px-4 py-2 border border-gray-500 rounded-lg w-100"></input>
           </div>

           <div className="bg-gray-400 text-white text-center px-4 py-2 w-100 rounded-lg"> Sign Up</div>

           <div className="">Already registered <span className="underline">Sign in</span></div>

       
        </div>

        <div className="text-gray-600 bg-gray-50 text-center text-sm py-6">By continuing, you agree to our <span className="underline">Terms of Services</span> and <span className="underline">Privacy Policy</span></div>

        

    </div>
  )
}

export default Signup