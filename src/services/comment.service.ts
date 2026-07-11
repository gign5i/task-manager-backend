import { CommentRespondDto } from "@/entities/comment/dto/comment-respond.dto";
import { CommentDto } from "@/entities/comment/dto/comment.dto";
import { TYPES } from "@/types";
import { ICommentRepository } from "@/types/comment.repository.interface";
import { ICommentService } from "@/types/comment.service.interface";
import { inject, injectable } from "inversify";
import { Comment } from "@/entities/comment/comment.entity";

@injectable()
export class CommentService implements ICommentService {
  constructor(
    @inject(TYPES.CommentRepository)
    private readonly commentRepository: ICommentRepository,
  ) {}

  async getAll(taskId: string | number): Promise<CommentRespondDto[] | null> {
    const result = await this.commentRepository.getAllByTaskId(taskId);

    return result;
  }

  async addComment(
    taskId: string | number,
    userId: string | number,
    newComment: CommentDto,
  ): Promise<void> {
    const { content, author } = newComment;

    const comment = new Comment(content, author, "NEW");

    await this.commentRepository.addComment(taskId, userId, comment);
  }

  async deleteComment(
    id: string | number,
    userId: string | number,
  ): Promise<void> {
    await this.commentRepository.deleteComment(id, userId);
  }

  async editComment(
    id: string | number,
    userId: string | number,
    updatedComment: CommentDto,
  ): Promise<void> {
    const { content, author } = updatedComment;

    const comment = new Comment(content, author, "EDITED");

    await this.commentRepository.updateComment(id, userId, comment);
  }

  async getById(id: string | number): Promise<CommentRespondDto | null> {
    return this.commentRepository.getById(id);
  }
}
