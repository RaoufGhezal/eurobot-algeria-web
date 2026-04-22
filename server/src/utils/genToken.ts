import jwt from "jsonwebtoken";

type payload_type = {
  sessionId: string;
  role: "admin";
};

export const genToken = (sessionId: string): string => {
  const secret = process.env.SECRET;
  if (!secret) {
    throw new Error("SECRET isnt defined in env");
  }

  const payload: payload_type = {
    sessionId,
    role: "admin",
  };

  return jwt.sign(payload, secret, {
    expiresIn: "8h",
  });
};
