import { IMiddleware } from "@/types/middleware.interface";
import { NextFunction, Response, Request } from "express";

export class AuthGuard implements IMiddleware {
  execute(req: Request, res: Response, next: NextFunction) {
    if (req.user) {
      next();
    } else {
      res.status(401).send({ message: "Not authorized" });
    }
  }
}
