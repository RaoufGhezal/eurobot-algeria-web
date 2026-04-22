import { Request, Response } from "express";

import Team from "../models/Team";

export const getTeams = async (req: Request, res: Response) => {
  try {
    const teams = await Team.find({});

    return res.status(200).json(teams);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createTeam = async (req: Request, res: Response) => {
  const { name, pts = 0 } = req.body;

  try {
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const exist = await Team.findOne({ name: name.trim() });
    if (exist) {
      return res.status(409).json({ message: "Name already exists" });
    }

    const team = await Team.create({
      name: name.trim(),
      pts,
    });

    return res.status(201).json(team);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateTeam = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { pts } = req.body;

  try {
    const team = await Team.findById(id);
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (typeof pts !== "number") {
      return res.status(400).json({ message: "pts must be a number" });
    }
    team.pts = pts;

    await team.save();

    return res.status(200).json(team);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const removeTeam = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const team = await Team.findByIdAndDelete(id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    return res.status(200).json({ message: "Team deleted" });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
