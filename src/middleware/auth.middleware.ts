import { IMiddleware } from "@/types/middleware.interface";
import { NextFunction, Response, Request } from "express";
import { JwtPayload, verify, VerifyErrors } from "jsonwebtoken";
import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { IConfigService } from "@/types/config.service.interface";

@injectable()
export class AuthMiddleware implements IMiddleware {
  constructor(
    @inject(TYPES.ConfigService) private readonly configService: IConfigService,
  ) {}

  execute(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies["accessToken"];

    if (token) {
      verify(
        token,
        this.configService.get("SECRET"),
        (err: VerifyErrors | null, payload?: JwtPayload | string) => {
          if (err) {
            next();
          } else if (payload && typeof payload !== "string") {
            req.user = {
              login: payload.login,
              id: payload.id,
            };
            next();
          } else {
            next();
          }
        },
      );
    } else {
      next();
    }
  }
}
