"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewJob() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    contactName: "",
    contactEmail: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;

    const res = await fetch(apiUrl!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("Job created successfully!");
      router.push("/");
      setForm({
        title: "",
        description: "",
        category: "",
        location: "",
        contactName: "",
        contactEmail: "",
      });
    } else {
      alert("Failed to create job");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Job</h1>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} />
        <br />

        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />
        <br />

        <input name="category" placeholder="Category" onChange={handleChange} />
        <br />

        <input name="location" placeholder="Location" onChange={handleChange} />
        <br />

        <input
          name="contactName"
          placeholder="Contact Name"
          onChange={handleChange}
        />
        <br />

        <input
          name="contactEmail"
          placeholder="Contact Email"
          onChange={handleChange}
        />
        <br />

        <button type="submit">Create Job</button>
      </form>
    </div>
  );
}
