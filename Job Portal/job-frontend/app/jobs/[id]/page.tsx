"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState<any>(null);
  const [status, setStatus] = useState("");

  const updateStatus = async () => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    const res = await fetch(`${apiUrl}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    const data = await res.json();

    if (res.ok) {
      setJob(data.job);
      alert("Status updated successfully");
    } else {
      alert(data.message || "Failed to update status");
    }
  };

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    if (!apiUrl || !id) return;

    fetch(`${apiUrl}/${id}`)
      .then((res) => res.json())
      .then((data) => setJob(data))
      .catch((err) => console.error(err));
  }, [id]);

  useEffect(() => {
    if (job) {
      setStatus(job.status || "Open");
    }
  }, [job]);

  if (!job) {
    return <p>Loading job details...</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <p>
        <b>Title:</b> {job.title}
      </p>
      <p>
        <b>Description:</b> {job.description}
      </p>
      <p>
        <b>Category:</b> {job.category}
      </p>
      <p>
        <b>Location:</b> {job.location}
      </p>
      <p>
        <b>Contact Name:</b> {job.contactName}
      </p>
      <p>
        <b>Contact Email:</b> {job.contactEmail}
      </p>
      <p>
        <b>Status:</b> {job.status}
      </p>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="Open">Open</option>
        <option value="Closed">Closed</option>
        <option value="In Progress">In Progress</option>
      </select>
      <button onClick={updateStatus}>Update Status</button>
    </div>
  );
}
