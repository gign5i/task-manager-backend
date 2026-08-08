import { IsNumber, IsString } from "class-validator";

export class TaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  author: string;

  @IsNumber()
  author_id: number;

  @IsNumber()
  project_id: number;

  @IsString()
  status: string;

  @IsString()
  type: string;
}
