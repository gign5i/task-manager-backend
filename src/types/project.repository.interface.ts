import { ProjectRespondDto } from "@/entities/project/dto/project-respond.dto";
import { Project } from "@/entities/project/project.entitiy";

export interface IProjectRepository {
  getAll(): Promise<ProjectRespondDto[] | null>;
  addProject(data: Project): Promise<void>;
  deleteProject(id: number): Promise<void>;
}
