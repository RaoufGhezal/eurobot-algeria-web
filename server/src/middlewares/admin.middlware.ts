import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { Session } from "../models/Session";

type dtoken = {
  sessionId: string;
  role: "admin";
  iat?: number;
  exp?: number;
};

export const checkAccess = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  try {
    const secret = process.env.SECRET;
    if (!secret) {
      return res.status(500).json({ message: "SECRET isnt defined in env" });
    }

    const decoded = jwt.verify(token, secret) as dtoken;

    if (decoded.role !== "admin" || !decoded.sessionId) {
      return res.status(401).json({ message: "Invalid access token" });
    }

    const session = await Session.findById(decoded.sessionId);

    if (!session) {
      return res.status(401).json({ message: "Session not found" });
    }

    (req as any).sessionId = decoded.sessionId;
    (req as any).role = decoded.role;

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid access token" });
  }
};
