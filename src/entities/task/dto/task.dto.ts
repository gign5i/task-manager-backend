import { IsString } from "class-validator";

export class TaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  author: string;

  @IsString()
  status: string;

  @IsString()
  type: string;
}
