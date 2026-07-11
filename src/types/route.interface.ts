import { IMiddleware } from "@/types/middleware.interface";
import { NextFunction, Response, Request, Router } from "express";

export interface IControllerRoute {
  path: string;
  func: (
    req: Request<any, any, any>,
    res: Response,
    next: NextFunction,
  ) => void;
  method: keyof Pick<Router, "get" | "post" | "put" | "patch" | "delete">;
  middlewares: IMiddleware[];
}

export type TExpressReturn = Response<any, Record<string, any>>;
