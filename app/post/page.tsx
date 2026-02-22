"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page() {
  const [title, setTitle] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [salary, setSalary] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const jobData = { title, location, type, salary, description };
    try {
      const response = await fetch("/api/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(jobData),
      });
      if (response.ok) {
        router.push("/browse");
      } else {
        console.error("Something went wrong within the try block of Post");
      }
    } catch (err) {
      if (err instanceof Error) {
        console.error("Encountered an error " + err);
      } else {
        console.log("Something went wrong!");
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center  ">
      <form
        className="flex flex-col gap-4 shadow-xl px-12 py-8 rounded-lg"
        onSubmit={handleSubmit}
      >
        <h1 className="text-2xl font-semibold text-gray-900 self-center">
          Post a new Job
        </h1>
        <div className="flex justify-center flex-col gap-2">
          <label htmlFor="Title" className="text-gray-900">
            Title
          </label>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            id="Title"
            className="border outline-none focus-visible:outline-purple-400 focus-visible:outline-dashed px-4 py-2 rounded-lg min-w-140"
          />
        </div>
        <div className="flex justify-center flex-col gap-2">
          <label htmlFor="Location" className="text-gray-900">
            Location
          </label>
          <input
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            type="text"
            id="Location"
            className="border px-4 py-2 rounded-lg min-w-140 focus-visible:outline-purple-400 focus-visible:outline-dashed"
          />
        </div>
        <div className="flex justify-center flex-col gap-2">
          <label htmlFor="Type" className="text-gray-900">
            Type
          </label>
          <input
            required
            value={type}
            onChange={(e) => setType(e.target.value)}
            type="text"
            id="Type"
            className="border px-4 py-2 rounded-lg min-w-140 focus-visible:outline-purple-400 focus-visible:outline-dashed"
          />
        </div>
        <div className="flex justify-center flex-col gap-2">
          <label htmlFor="Salary" className="text-gray-900">
            Salary
          </label>
          <input
            required
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            type="number"
            id="Salary"
            className="border px-4 py-2 rounded-lg min-w-140 focus-visible:outline-purple-400 focus-visible:outline-dashed"
          />
        </div>
        <div className="flex justify-center flex-col gap-2">
          <label htmlFor="Description" className="text-gray-900">
            Description
          </label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            id="Description"
            className="border px-4 py-2 rounded-lg min-w-140 focus-visible:outline-purple-400 focus-visible:outline-dashed"
          />
        </div>
        <button
          type="submit"
          className="cursor-pointer bg-linear-to-br from-purple-500 to-purple-900 text-xl text-gray-50 px-6 py-2 rounded-lg hover:bg-linear-to-tl hover:from-purple-500 hover:to-purple-900  shadow-xl transition-all duration-300 focus-visible:outline-purple-400 focus-visible:outline-dashed"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
