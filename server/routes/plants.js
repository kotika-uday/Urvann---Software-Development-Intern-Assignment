import express from "express";
import Plant from "../models/Plant.js";

const router = express.Router();

// GET all plants
router.get("/", async (req, res) => {
  const plants = await Plant.find();
  res.json(plants);
});

// ADD a new plant
router.post("/", async (req, res) => {
  try {
    const plant = new Plant(req.body);
    await plant.save();
    res.json(plant);
  } catch (err) {
    res.status(400).json({ error: "Failed to add plant", details: err });
  }
});

// UPDATE plant stock or availability
router.put("/:id", async (req, res) => {
  try {
    const updated = await Plant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Failed to update plant", details: err });
  }
});

// DELETE a plant
router.delete("/:id", async (req, res) => {
  try {
    await Plant.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete plant", details: err });
  }
});

export default router;
