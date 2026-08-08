import { ProjectDto } from "@/entities/project/dto/project.dto";
import { IsDate, IsNumber } from "class-validator";

export class ProjectRespondDto extends ProjectDto {
  @IsNumber()
  id: number;

  @IsDate({ message: "createdAt is required" })
  created_at: Date;

  @IsDate({ message: "updatedAt is required" })
  updated_at: Date;
}
