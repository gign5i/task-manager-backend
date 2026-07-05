import { IMiddleware } from "@/types/middleware.interface";
import { NextFunction, Response, Request } from "express";
import { verify } from "jsonwebtoken";

export class AuthMiddleware implements IMiddleware {
  constructor(private secret: string) {}

  execute(req: Request, res: Response, next: NextFunction) {
    const credentials = req.headers.authorization;

    if (credentials) {
      verify(credentials.split(" ")[1], this.secret, (err, payload) => {
        if (err) {
          next();
        } else if (payload && typeof payload !== "string") {
          req.user = payload.email;
          next();
        } else {
          next();
        }
      });
    } else {
      next();
    }
  }
}
