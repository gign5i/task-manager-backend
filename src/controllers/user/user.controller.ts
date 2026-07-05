import { BaseController } from "@/controllers/base.controller";
import { IUserController } from "@/types/user.controller.interface";
import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { ILoggerService } from "@/types/logger.service.interface";
import { IConfigService } from "@/types/config.service.interface";
import { NextFunction, Request, Response } from "express";
import { ValidatorMiddleware } from "@/middleware/validator.middleware";
import { UserLoginDto } from "@/entities/user/dto/user-login.dto";
import { UserRegisterDto } from "@/entities/user/dto/user-register.dto";
import { sign } from "jsonwebtoken";
import { IUserService } from "@/types/user.service.interface";
import { HTTPError } from "@/common/http-error.class";
import { AuthGuard } from "@/common/auth.guard";

@injectable()
export class UserController extends BaseController implements IUserController {
  constructor(
    @inject(TYPES.LoggerService) logger: ILoggerService,
    @inject(TYPES.UserService) private userService: IUserService,
    @inject(TYPES.ConfigService) private configService: IConfigService,
  ) {
    super(logger);
    this.bindRoutes([
      {
        path: "/login",
        method: "post",
        func: this.login,
        middlewares: [new ValidatorMiddleware(UserLoginDto)],
      },
      {
        path: "/register",
        method: "post",
        func: this.register,
        middlewares: [new ValidatorMiddleware(UserLoginDto)],
      },
      {
        path: "/info",
        method: "get",
        func: this.info,
        middlewares: [new AuthGuard()],
      },
    ]);
  }

  async login(
    req: Request<{}, {}, UserLoginDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const verify = await this.userService.validateUser(req.body);

    if (!verify) {
      return next(new HTTPError(401, "Authentication failed", "login"));
    }
    const jwt = this.setJwt(req.body.login, this.configService.get("SECRET"));
    this.ok(res, { jwt });
  }

  async register(
    req: Request<{}, {}, UserRegisterDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const newUser = await this.userService.createUser(req.body);
    if (!newUser) {
      this.logger.error("User already exists");
    }
    this.ok(res, { login: newUser.login, id: newUser.id });
  }

  async info(
    { user }: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    if (!user) return;
    const existedUser = await this.userService.getUser(user);
    this.ok(res, { login: existedUser.login, id: existedUser?.id });
  }

  private async setJwt(login: string, secret: string): Promise<string> {
    return new Promise<string>(async (resolve, reject) =>
      sign(
        {
          login,
          iat: Math.floor(Date.now() / 1000),
        },
        secret,
        {
          algorithm: "HS256",
        },
        (err, token) => {
          if (err) {
            reject(err);
          } else {
            resolve(token as string);
          }
        },
      ),
    );
  }
}
