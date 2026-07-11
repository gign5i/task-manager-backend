import { CommentDto } from "@/entities/comment/dto/comment.dto";
import { IsDate, IsNumber, IsOptional, IsString } from "class-validator";

export class CommentRespondDto extends CommentDto {
  @IsNumber()
  id: number;

  @IsNumber()
  user_id: number;

  @IsNumber()
  task_id: number;

  @IsDate({ message: "createdAt is required" })
  created_at: Date;

  @IsDate({ message: "updatedAt is required" })
  updated_at: Date;

  @IsString()
  status: string;
}
