import { CommentRespondDto } from "@/entities/comment/dto/comment-respond.dto";
import { CommentDto } from "@/entities/comment/dto/comment.dto";

export interface ICommentService {
  getById(id: string | number): Promise<CommentRespondDto | null>;
  getAll(taskId: string | number): Promise<CommentRespondDto[] | null>;
  editComment(
    id: string | number,
    userId: string | number,
    updatedComment: CommentDto,
  ): Promise<void>;
  deleteComment(id: string | number, userId: string | number): Promise<void>;
  addComment(
    taskId: string | number,
    userId: string | number,
    newComment: CommentDto,
  ): Promise<void>;
}
