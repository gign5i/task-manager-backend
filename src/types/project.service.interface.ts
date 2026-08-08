import { ProjectRespondDto } from "@/entities/project/dto/project-respond.dto";
import { ProjectDto } from "@/entities/project/dto/project.dto";

export interface IProjectService {
  getAll(): Promise<ProjectRespondDto[] | null>;
  addProject(data: ProjectDto): Promise<void>;
  deleteProject(id: number): Promise<void>;
}
