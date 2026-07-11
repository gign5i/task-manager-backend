import { CommentDto } from "@/entities/comment/dto/comment.dto";
import { IsDate, IsNumber } from "class-validator";

export class CommentRespondDto extends CommentDto {
  @IsNumber()
  id: number;

  @IsDate({ message: "createdAt is required" })
  createdAt: Date;

  @IsDate({ message: "updatedAt is required" })
  updatedAt: Date;
}
