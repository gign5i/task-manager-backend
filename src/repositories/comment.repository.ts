import { Comment } from "@/entities/comment/comment.entity";
import { CommentRespondDto } from "@/entities/comment/dto/comment-respond.dto";
import { CommentDto } from "@/entities/comment/dto/comment.dto";
import { TYPES } from "@/types";
import { ICommentRepository } from "@/types/comment.repository.interface";
import { INeonService } from "@/types/neon.service.interface";
import { inject, injectable } from "inversify";

@injectable()
export class CommentRepository implements ICommentRepository {
  constructor(
    @inject(TYPES.NeonService) private readonly neonService: INeonService,
  ) {}

  private async canBeEditable(
    id: string | number,
    userId: string | number,
  ): Promise<boolean> {
    const [existedComment] = (await this.neonService.db`
    SELECT id, user_id FROM comments WHERE id=${id}
    `) as CommentRespondDto[];

    if (!existedComment) return false;

    if (Number(existedComment.user_id) !== Number(userId)) return false;

    return true;
  }

  async getById(id: number | string): Promise<CommentRespondDto | null> {
    const result = (await this.neonService.db`
    SELECT * FROM comments WHERE id=${id}
    `) as CommentRespondDto[];

    return result[0];
  }

  async addComment(
    taskId: string | number,
    userId: string | number,
    newComment: Comment,
  ): Promise<void> {
    const { content, author, status } = newComment;

    await this.neonService.db`
    INSERT INTO comments (task_id, user_id, content, author, status)
    VALUES (${taskId}, ${userId}, ${content}, ${author}, ${status})
    `;
  }

  async getAllByTaskId(
    taskId: number | string,
  ): Promise<CommentRespondDto[] | null> {
    const result = (await this.neonService.db`
    SELECT * FROM comments WHERE task_id=${taskId}
    `) as CommentRespondDto[];

    if (!result.length) return null;

    return result;
  }

  async deleteComment(
    id: string | number,
    userId: string | number,
  ): Promise<void> {
    const status = await this.canBeEditable(id, userId);

    if (!status) return;

    await this.neonService.db`
    DELETE FROM comments WHERE id=${id}
    `;
  }

  async updateComment(
    id: string | number,
    userId: string | number,
    updatedComment: Comment,
  ): Promise<void> {
    const { content } = updatedComment;

    const status = await this.canBeEditable(id, userId);

    if (!status) return;

    await this.neonService.db`
    UPDATE comments
    SET content=${content}, status=${"EDITED"}
    WHERE id=${id}
    `;
  }
}
