import { IsDate, IsNumber } from "class-validator";
import { TaskDto } from "@/entities/task/dto/task.dto";

export class TaskRespondDto extends TaskDto {
  @IsNumber()
  id: number;

  @IsDate({ message: "createdAt is required" })
  createdAt: Date;

  @IsDate({ message: "updatedAt is required" })
  updatedAt: Date;
}
