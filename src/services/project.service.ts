import { inject, injectable } from "inversify";
import { IProjectService } from "@/types/project.service.interface";
import { TYPES } from "@/types";
import { IProjectRepository } from "@/types/project.repository.interface";
import { ProjectRespondDto } from "@/entities/project/dto/project-respond.dto";
import { ProjectDto } from "@/entities/project/dto/project.dto";
import { Project } from "@/entities/project/project.entitiy";

@injectable()
export class ProjectService implements IProjectService {
  constructor(
    @inject(TYPES.ProjectRepository)
    private projectRepository: IProjectRepository,
  ) {}

  async getAll(): Promise<ProjectRespondDto[] | null> {
    return await this.projectRepository.getAll();
  }

  async addProject(data: ProjectDto): Promise<void> {
    const { title, status } = data;

    const newProject = new Project(title, status);

    await this.projectRepository.addProject(newProject);
  }

  async deleteProject(id: number): Promise<void> {
    await this.projectRepository.deleteProject(id);
  }
}
