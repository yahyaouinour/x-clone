import { Application } from "express";
import { validation } from "../middleware/validate";
import { loginController } from "../controllers/auth";
import { z } from "zod";

export function configureAuth(app: Application) {
  app.post("/login", [
    validation(
      z.object({
        body: z.object({
          email: z.string().email(),
          password: z.string(),
        }),
      })
    ),
    loginController,
  ]);
}
