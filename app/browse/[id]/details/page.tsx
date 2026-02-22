import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa6";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  // Fetching directly in the component body is cleaner for Server Components
  const job = await prisma.job.findUnique({
    where: { id },
  });

  if (!job) {
    notFound();
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 py-20 px-4">
      <div className="max-w-4xl w-full bg-white shadow-2xl rounded-3xl overflow-hidden">
        <Link
          href={"/browse"}
          className="flex items-center gap-4 text-purple-400 hover:text-purple-500 translate-x-5 translate-y-5 "
        >
          <FaArrowLeft />
          <span>Back to Jobs</span>
        </Link>
        <div className="p-8 md:p-12 border-b border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider mb-4">
                {job.type}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                {job.title}
              </h1>
              <p className="text-xl text-gray-500 mt-2">{job.location}</p>
            </div>

            <div className="text-left md:text-right">
              <p className="text-sm text-gray-400 uppercase font-semibold">
                Salary Range
              </p>
              <p className="text-3xl font-bold text-gray-900">{job.salary}</p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 md:p-12">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            About the Role
          </h3>
          <p className="text-gray-600 leading-relaxed whitespace-pre-line">
            {job.description}
          </p>

          {/* Action Area */}
          <div className="mt-12 flex items-center justify-center border-t border-gray-100 pt-10">
            <button className=" flex items-center justify-center gap-2  cursor-pointer bg-linear-to-br from-purple-500 to-purple-900 text-xl text-gray-50 px-8 py-2 rounded-xl hover:bg-linear-to-tl hover:from-purple-500 hover:to-purple-900  shadow-xl ">
              Apply for this Position
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
