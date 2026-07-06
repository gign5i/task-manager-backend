import { IMiddleware } from "@/types/middleware.interface";
import { NextFunction, Response, Request } from "express";
import { JwtPayload, verify, VerifyErrors } from "jsonwebtoken";

export class AuthMiddleware implements IMiddleware {
  constructor(private secret: string) {}

  execute(req: Request, res: Response, next: NextFunction) {
    // const credentials = req.headers.authorization;
    const token = req.cookies['accessToken'];

    if (token) {
      verify(token, this.secret, (err: VerifyErrors | null, payload?: JwtPayload | string) => {
        if (err) {
          next();
        } else if (payload && typeof payload !== "string") {
          req.user = payload.login;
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
