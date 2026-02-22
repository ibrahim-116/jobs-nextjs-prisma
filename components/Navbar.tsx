import Link from "next/link";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'

export default function Navbar() {
  return (
    <nav className="w-full bg-gray-50 ">
      

      <div className="mx-auto max-w-7xl px-4 md:px-16 py-2 flex items-center justify-between">
        
        <Link href={"/"} className="focus-visible:outline-purple-400 focus-visible:outline-dashed">
          <div className="flex gap-2 items-center focus-visible:outline-purple-400 focus-visible:outline-dashed">
            <div className="rounded-full bg-purple-800 w-5 h-5 focus-visible:outline-purple-400 focus-visible:outline-dashed"></div>
            <h1 className="text-lg font-semibold text-purple-800">Jobs</h1>
          </div>
        </Link>

        <div className="text-md flex justify-between gap-10 items-center text-gray-800">
          <Link className="hover:underline decoration-transparent hover:decoration-purple-600 transition-all duration-300 underline-offset-4 ease-in-out focus-visible:outline-purple-400 focus-visible:outline-dashed" href={"/"}>Home</Link>
          <Link className="hover:underline decoration-transparent hover:decoration-purple-600 transition-all duration-300 underline-offset-4 ease-in-out focus-visible:outline-purple-400 focus-visible:outline-dashed" href={"/browse"}>Browse Jobs</Link>
          <Link className="hover:underline decoration-transparent hover:decoration-purple-600 transition-all duration-300 underline-offset-4 ease-in-out focus-visible:outline-purple-400 focus-visible:outline-dashed" href={"/post"}>Post Jobs</Link>
          
          <div className="flex items-center gap-4">
            <SignedOut>
              <SignInButton >
                <button className="  cursor-pointer  text-md text-gray-50 px-4 py-2 rounded-lg shadow-lg
            bg-linear-to-br from-purple-500 to-purple-900 hover:bg-linear-to-tl hover:from-purple-500 hover:to-purple-900   transition-all duration-300 mb-8 focus-visible:outline-purple-400 focus-visible:outline-dashed">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton> 
                 <button className="  cursor-pointer  text-md text-gray-50 px-4 py-2 rounded-lg shadow-lg
            bg-linear-to-br from-purple-500 to-purple-900 hover:bg-linear-to-tl hover:from-purple-500 hover:to-purple-900   transition-all duration-300 mb-8 focus-visible:outline-purple-400 focus-visible:outline-dashed">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>
           
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
          
        </div>

      </div>
    </nav>
  );
}