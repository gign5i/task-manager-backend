import { IsString } from "class-validator";

export class CommentDto {
  @IsString()
  content: string;

  @IsString()
  author: string;

  @IsString()
  status: string;
}
