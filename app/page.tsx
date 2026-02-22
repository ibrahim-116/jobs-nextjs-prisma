import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export default function Home() {
  return (
    <>
      <div className="flex flex-col gap-10 h-screen items-center justify-center bg-linear-to-b from--purple-100 to-purple-500 bg-center bg-cover overflow-y-hidden">
        <div className="flex flex-col gap-4 items-center max-w-[50%] text-center bg-transparent px-12 py-8 rounded-3xl">
          <h1 className="text-7xl text-gray-900 font-bold tracking-wide">
            Browse and apply for Jobs!
          </h1>
          <h2 className="text-gray-700 text-md">
            Finding the right career path should be as seamless as building a
            clean user interface. This platform connects talented software
            engineers and developers with high-impact opportunities at top
            companies worldwide.
          </h2>
        </div>
        <Link
          href={"/browse"}
          className="w-[40%] flex items-center justify-center gap-2  cursor-pointer bg-linear-to-br from-purple-500 to-purple-900 text-2xl text-gray-50 px-12 py-4 rounded-2xl hover:bg-linear-to-tl hover:from-purple-500 hover:to-purple-900  shadow-2xl transition-all duration-300"
        >
          Explore <FaArrowRight className="translate-y-0.5" />{" "}
        </Link>
      </div>
    </>
  );
}
