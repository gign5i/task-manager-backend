import { TYPES } from "@/types";
import { ICommentController } from "@/types/comment.controller.interface";
import { ICommentService } from "@/types/comment.service.interface";
import { ILoggerService } from "@/types/logger.service.interface";
import { inject, injectable } from "inversify";
import { BaseController } from "../base.controller";
import { CommentDto } from "@/entities/comment/dto/comment.dto";
import { Request, Response, NextFunction } from "express";
import { AuthGuard } from "@/common/auth.guard";
import { ValidatorMiddleware } from "@/middleware/validator.middleware";
import { HTTPError } from "@/common/http-error.class";

@injectable()
export class CommentController
  extends BaseController
  implements ICommentController
{
  constructor(
    @inject(TYPES.LoggerService)
    private readonly loggerService: ILoggerService,
    @inject(TYPES.CommentService)
    private readonly commentService: ICommentService,
  ) {
    super(loggerService);

    this.bindRoutes([
      {
        path: "/add-comment/:taskId",
        method: "post",
        func: this.addComment,
        middlewares: [new AuthGuard(), new ValidatorMiddleware(CommentDto)],
      },
      {
        path: "/delete-comment/:id",
        method: "delete",
        func: this.deleteComment,
        middlewares: [new AuthGuard()],
      },
      {
        path: "/edit-comment/:id",
        method: "patch",
        func: this.editComment,
        middlewares: [new AuthGuard(), new ValidatorMiddleware(CommentDto)],
      },
      {
        path: "/comments/:taskId",
        method: "get",
        func: this.getAll,
        middlewares: [new AuthGuard()],
      },
      {
        path: "/comment/:id",
        method: "get",
        func: this.getById,
        middlewares: [new AuthGuard()],
      },
    ]);
  }

  async addComment(
    req: Request<{ taskId: string | number }, {}, CommentDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const newComment = req.body;
    const { taskId } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return next(new HTTPError(401, "Not authorized", "addComment"));
    }

    await this.commentService.addComment(taskId, userId, newComment);

    this.ok(res, {
      message: `New comment has been added to task with id:${taskId}`,
    });
  }

  async deleteComment(
    req: Request<{ id: string | number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { id } = req.params;

    const userId = req.user?.id;

    if (!userId) {
      return next(new HTTPError(401, "Not authorized", "deleteComment"));
    }

    await this.commentService.deleteComment(id, userId);

    this.ok(res, {
      message: `Comment with id: ${id} has been deleted`,
    });
  }

  async getAll(
    req: Request<{ taskId: string | number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { taskId } = req.params;

    const result = await this.commentService.getAll(taskId);

    this.ok(res, {
      data: result,
    });
  }

  async getById(
    req: Request<{ id: string }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { id } = req.params;

    const result = await this.commentService.getById(id);

    this.ok(res, {
      data: result,
    });
  }

  async editComment(
    req: Request<{ id: string | number }, {}, CommentDto>,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const { id } = req.params;
    const updatedComment = req.body;

    const userId = req.user?.id;

    if (!userId) {
      return next(new HTTPError(401, "Not authorized", "editComment"));
    }

    await this.commentService.editComment(id, userId, updatedComment);

    this.ok(res, {
      message: `Comment with id: ${id} has been edited`,
    });
  }
}
