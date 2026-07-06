import { IExceptionFilter } from "@/types/exception.filter.interface";
import { NextFunction, Request, Response } from "express";
import { inject, injectable } from "inversify";
import { HTTPError } from "@/common/http-error.class";
import { LoggerService } from "@/services/logger.service";
import { TYPES } from "@/types";

@injectable()
export class ExceptionFilter implements IExceptionFilter {
  constructor(@inject(TYPES.LoggerService) private logger: LoggerService) {}
  catch(
    err: Error | HTTPError,
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    if (err instanceof HTTPError) {
      this.logger.error(`[${err.context}] Error occurred: ${err.message}]`);
      const code = err.statusCode;
      res.status(code).send({ message: err.message });
    } else {
      this.logger.error(`[${req.method}] Error occurred: ${err.message}]`);
      res.status(500).send({ message: err.message });
    }
  }
}
