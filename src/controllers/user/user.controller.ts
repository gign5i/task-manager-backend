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
        middlewares: [new ValidatorMiddleware(UserRegisterDto)],
      },
      {
        path: "/logout",
        method: "post",
        func: this.logout,
        middlewares: [new AuthGuard()],
      },
      {
        path: "/info",
        method: "get",
        func: this.info,
        middlewares: [new AuthGuard()],
      },
      {
        path: "/all",
        method: "get",
        func: this.getAll,
        middlewares: [new AuthGuard()],
      },
    ]);
  }

  async login(
    req: Request<{}, {}, UserLoginDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    console.log("req.body: ", req.body);
    const verify = await this.userService.validateUser(req.body);

    if (!verify) {
      return next(new HTTPError(401, "Authentication failed", "login"));
    }

    const user = await this.userService.getUser(req.body.login);
    const jwt = await this.setJwt(
      user?.login!,
      Number(user?.id)!,
      this.configService.get("SECRET"),
    );
    res.cookie("accessToken", jwt, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // Время жизни: 7 дней
    });

    this.ok(res, { message: "Login has been successful" }); // NOTE: проверка
  }

  async register(
    req: Request<{}, {}, UserRegisterDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const newUser = await this.userService.createUser(req.body);
    if (!newUser) {
      return next(new HTTPError(422, "User already exist", "register"));
    }
    this.ok(res, { login: newUser.login, id: newUser.id });
  }

  async info(
    { user }: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    if (!user) return;
    console.log(user);
    const existedUser = await this.userService.getUser(user.login);
    this.ok(res, {
      login: existedUser?.login ?? null,
      id: existedUser?.id ?? null,
      firstName: existedUser?.firstName ?? null,
      lastName: existedUser?.lastName ?? null,
      email: existedUser?.email ?? null,
      role: existedUser?.role ?? null,
    });
  }

  async logout(req: Request, res: Response, next: NextFunction): Promise<void> {
    const token = req.cookies["accessToken"];
    if (token) {
      res.clearCookie("accessToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
      });
      this.logger.log(`[UserController] | cookie has been successfuly deleted`);
      this.ok(res, {});
    } else {
      this.ok(res, { message: "failed operation" });
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
    const result = await this.userService.getAll();

    this.ok(res, {
      data: result,
    });
  }

  private async setJwt(
    login: string,
    id: number,
    secret: string,
  ): Promise<string> {
    return new Promise<string>(async (resolve, reject) =>
      sign(
        {
          login,
          id,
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
