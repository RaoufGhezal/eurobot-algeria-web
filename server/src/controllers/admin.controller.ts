import { Request, Response } from "express";

import { genToken } from "../utils/genToken";
import { Session } from "../models/Session";

export const enterAdmin = async (req: Request, res: Response) => {
  const { code } = req.body;

  try {
    if (!code || typeof code !== "string") {
      return res.status(400).json({ message: "Code is required" });
    }

    const admin_code = process.env.ADMIN_CODE;

    if (!admin_code) {
      return res.status(500).json({
        message: "ADMIN_CODE isnt defined in env",
      });
    }

    let isValidCode = false;

    isValidCode = code === admin_code;

    if (!isValidCode) {
      return res.status(401).json({ message: "Wrong access code" });
    }

    const session = new Session({
      type: "admin",
      createdAt: new Date(),
    });

    await session.save();

    const accessToken = genToken(String(session._id));

    return res
      .cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 8 * 60 * 60 * 1000,
      })
      .status(200)
      .json({
        message: "Entered as admin",
      });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const checkAdmin = async (req: Request, res: Response) => {
  return res.status(200).json(true);
};
