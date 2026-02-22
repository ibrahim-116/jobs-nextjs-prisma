"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";

export default function Page() {
  interface Job {
    id: string;
    title: string;
    location: string;
    type: string;
    postedBy: string;
    salary: string;
    description: string;
  }
  const [jobs, setJobs] = useState<Job[]>([]);
  const router = useRouter();
  useEffect(() => {
    async function getJobs() {
      try {
        const jobs = await fetch("/api/");
        const data = await jobs.json();
        console.log("API Response: ", data);
        setJobs(data);
      } catch (e) {
        if (e instanceof Error) {
          console.error("Encountered some error " + e);
        } else {
          console.error("Something went wrong!");
        }
      }
    }
    getJobs();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center mt-40 gap-10 px-4 py-10">
      <h1 className="text-4xl font-semibold text-gray-900">
        Available Opportunities
      </h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:mt-10">
        {jobs &&
          jobs.map((job: Job) => (
            <div key={job.id} className="px-8 py-6 shadow-xl rounded-2xl ">
              <div className="flex gap-2 items-center justify-between">
                <h1 className="text-5xl  font-bold text-gray-900">
                  {job.title}
                </h1>
                <div>
                  <h2 className="text-lg text-gray-600 font-semibold">
                    Salary Range
                  </h2>
                  <p className="text-md text-purple-400">{job.salary}</p>
                </div>
              </div>
              <hr className="w-full h-2 text-gray-300 mt-10 mb-5" />

              <div className="bg-purple-200 rounded-full px-2 py-2 w-fit">
                <h1 className="text-md text-purple-600 ">{job.type}</h1>
              </div>
              <hr className="w-full h-2 text-gray-300 mt-5 mb-2" />

              <div className="grid mb-10">
                <span className="text-sm text-gray-600 font-semibold">
                  About the role:{" "}
                </span>
                <h1 className="text-lg  line-clamp-1 text-gray-600">
                  {job.description}
                </h1>
              </div>
              <Link
                prefetch
                href={`/browse/${job.id}/details`}
                className=" flex items-center justify-center gap-2  cursor-pointer bg-linear-to-br from-purple-500 to-purple-900 text-xl text-gray-50 px-8 py-2 rounded-xl hover:bg-linear-to-tl hover:from-purple-500 hover:to-purple-900  shadow-xl "
              >
                Apply <FaArrowRight className="translate-y-0.5 size-5" />
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
}
