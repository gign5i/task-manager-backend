import { Comment } from "@/entities/comment/comment.entity";
import { CommentRespondDto } from "@/entities/comment/dto/comment-respond.dto";

export interface ICommentRepository {
  getById(id: number | string): Promise<CommentRespondDto | null>;
  getAllByTaskId(taskIs: number | string): Promise<CommentRespondDto[] | null>;
  updateComment(
    id: string | number,
    userId: string | number,
    updatedComment: Comment,
  ): Promise<void>;
  deleteComment(id: string | number, userId: string | number): Promise<void>;
  addComment(
    taskid: string | number,
    userId: string | number,
    newComment: Comment,
  ): Promise<void>;
}
