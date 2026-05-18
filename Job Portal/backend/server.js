console.log("SERVER FILE LOADED");
console.log("RUNNING THIS FILE");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

//test API
app.get("/test", (req, res) => {
  res.send("Server works");
});

//create post API
const Job = require("./models/Job");

app.post("/api/jobs", async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      contactName,
      contactEmail,
    } = req.body;

    const job = new Job({
      title,
      description,
      category,
      location,
      contactName,
      contactEmail,
      // status is auto "Open"
      // createdAt is auto generated
    });

    await job.save();

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
    });
  }
});

//get all jobs or with filters
app.get("/api/jobs", async (req, res) => {
  try {
    const { category, status } = req.query;

    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (status) {
      filter.status = status;
    }

    const jobs = await Job.find(filter);

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//Fetch single job by ID
app.get("/api/jobs/:id", async (req, res) => {
  const job = await Job.findById(req.params.id);
  res.json(job);
});

//update only status of a job
app.patch("/api/jobs/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const job = await Job.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({
      message: "Status updated successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//Delete a job
app.delete("/api/jobs/:id", async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job deleted" });
});

// start server
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
