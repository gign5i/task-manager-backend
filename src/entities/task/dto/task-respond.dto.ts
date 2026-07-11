import { IsArray, IsDate, IsNumber, IsOptional } from "class-validator";
import { TaskDto } from "@/entities/task/dto/task.dto";
import { CommentRespondDto } from "@/entities/comment/dto/comment-respond.dto";

export class TaskRespondDto extends TaskDto {
  @IsNumber()
  id: number;

  @IsDate({ message: "createdAt is required" })
  created_at: Date;

  @IsDate({ message: "updatedAt is required" })
  updated_at: Date;

  @IsArray()
  @IsOptional()
  comments: CommentRespondDto[];
}
