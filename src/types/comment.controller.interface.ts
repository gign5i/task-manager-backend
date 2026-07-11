import { CommentDto } from "@/entities/comment/dto/comment.dto";
import { NextFunction, Request, Response } from "express";

export interface ICommentController {
  getById(
    req: Request<{ id: string }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  getAll(
    req: Request<{ taskId: string | number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  editComment(
    req: Request<
      { id: string | number; userId: string | number },
      {},
      CommentDto
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  deleteComment(
    req: Request<{ id: string | number; userId: string | number }, {}, {}>,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
  addComment(
    req: Request<
      { taskId: string | number; userId: string | number },
      {},
      CommentDto
    >,
    res: Response,
    next: NextFunction,
  ): Promise<void>;
}
