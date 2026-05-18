"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl) {
      console.error("API URL missing");
      return;
    }

    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((err) => console.error(err));
  }, []);

  //Delete button function
  const handleDelete = async (id: string) => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    const res = await fetch(`${apiUrl}/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setJobs((prev) => prev.filter((job: any) => job._id !== id));
    } else {
      alert("Failed to delete job");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Job Portal</h1>

      <h2>Latest Jobs</h2>
      <Link href="/new-job">Create New Job</Link>

      {jobs.length === 0 ? (
        <p>No jobs available</p>
      ) : (
        jobs.map((job: any) => (
          <div key={job._id}>
            <h3>{job.title}</h3>
            <p>{job.category}</p>

            <Link href={`/jobs/${job._id}`}>View Details</Link>

            <button onClick={() => handleDelete(job._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}
