import { IsArray, IsOptional, IsString } from "class-validator";
import { CommentDto } from "@/entities/comment/dto/comment-dto";

export class TaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  creator: string;

  @IsString()
  status: string;

  @IsString()
  type: string;

  @IsArray()
  @IsOptional()
  comments: CommentDto[];
}
