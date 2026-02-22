import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();
  const newJob = await prisma.job.create({
    data: {
      title: data.title,
      location: data.location,
      type: data.type,
      salary: String(data.salary),
      description: data.description,
    },
  });
  return NextResponse.json(newJob);
}
