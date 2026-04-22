import { Request, Response } from "express";

import Match from "../models/Match";
import Team from "../models/Team";

export const getMatches = async (req: Request, res: Response) => {
  try {
    const matches = await Match.find({});

    return res.status(200).json(matches);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const createMatch = async (req: Request, res: Response) => {
  const { teamA, teamB, status = "upcoming" } = req.body;

  try {
    if (!teamA || !teamB) {
      return res.status(400).json({ message: "Team A/B are required" });
    }

    if (teamA === teamB) {
      return res.status(400).json({ message: "Team cant be the same" });
    }

    const exist_a = await Team.findById(teamA);
    if (!exist_a) {
      return res.status(404).json({ message: "team A not found" });
    }

    const exist_b = await Team.findById(teamB);
    if (!exist_b) {
      return res.status(404).json({ message: "team B not found" });
    }

    const match = await Match.create({
      teamA,
      teamB,
      ptsA: 0,
      ptsB: 0,
      status,
    });

    return res.status(201).json(match);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateMatch = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { ptsA, ptsB } = req.body;

  try {
    const match = await Match.findById(id);
    if (!match) {
      return res.status(404).json({ message: "Match not found" });
    }

    const exist_a = await Team.findById(match.teamA);
    const exist_b = await Team.findById(match.teamB);
    if (!exist_a || !exist_b) {
      return res.status(404).json({ message: "Match teams not found" });
    }

    const oldPtsA = match.ptsA;
    const oldPtsB = match.ptsB;

    if (ptsA !== undefined) {
      const diffA = ptsA - oldPtsA;
      match.ptsA = ptsA;
      exist_a.pts += diffA;
    }

    if (ptsB !== undefined) {
      const diffB = ptsB - oldPtsB;
      match.ptsB = ptsB;
      exist_b.pts += diffB;
    }

    await match.save();
    await exist_a.save();
    await exist_b.save();

    return res.status(200).json(match);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const startMatch = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const match = await Match.findById(id);
    if (!match) {
      return res.status(404).json({ message: "Match not found" });
    }

    match.status = "currently";
    await match.save();

    return res.status(200).json(match);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const endMatch = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const match = await Match.findById(id);
    if (!match) {
      return res.status(404).json({ message: "Match not found" });
    }

    match.status = "finished";
    await match.save();

    return res.status(200).json(match);
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const removeMatch = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const match = await Match.findByIdAndDelete(id);

    if (!match) {
      return res.status(404).json({ message: "Match not found" });
    }

    return res.status(200).json({ message: "Match deleted" });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
