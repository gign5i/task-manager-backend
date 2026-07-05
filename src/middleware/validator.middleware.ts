import { IMiddleware } from "@/types/middleware.interface";
import { ClassConstructor, plainToInstance } from "class-transformer";
import { NextFunction, Response, Request } from "express";
import { validate } from "class-validator";

export class ValidatorMiddleware implements IMiddleware {
  constructor(private classToValidate: ClassConstructor<object>) {}
  execute({ body }: Request, res: Response, next: NextFunction) {
    const instance = plainToInstance(this.classToValidate, body);
    validate(instance).then((errors) => {
      if (errors.length > 0) {
        res.status(422).send(errors);
      } else {
        next();
      }
    });
  }
}
