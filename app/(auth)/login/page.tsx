import { FaGoogle } from "react-icons/fa6";

export default function Page(){
    return (
        <div className="flex items-center justify-center flex-col mt-20">
          <form className="flex flex-col gap-4 shadow-xl px-12 py-8 rounded-xl">
            <h1 className="text-2xl font-semibold text-gray-900 self-center">Welcome Back!</h1>
       
            <button className="flex gap-4 justify-center items-center cursor-pointer  text-xl text-gray-50 px-6 py-2 rounded-lg shadow-xl
            bg-linear-to-br from-purple-500 to-purple-900 hover:bg-linear-to-tl hover:from-purple-500 hover:to-purple-900   transition-all duration-300 mb-8 focus-visible:outline-purple-400 focus-visible:outline-dashed"><span><FaGoogle></FaGoogle></span>Login with Google!</button>

       
           <p className="text-sm text-gray-500">By loging in you agree to our <a href="#" className="text-blue-600 underline focus-visible:outline-blue-400 focus-visible:outline-dashed">Terms of service</a> and <a href="#" className="text-blue-600 underline focus-visible:outline-blue-400 focus-visible:outline-dashed">Privacy Policy</a></p>

          </form>
        </div>
    )
}