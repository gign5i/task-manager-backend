import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { NeonService } from "@/services/neon.service";
import { IProjectRepository } from "@/types/project.repository.interface";
import { ProjectRespondDto } from "@/entities/project/dto/project-respond.dto";
import { Project } from "@/entities/project/project.entitiy";

@injectable()
export class ProjectRepository implements IProjectRepository {
  constructor(
    @inject(TYPES.NeonService) private readonly neonService: NeonService,
  ) {}

  async getAll(): Promise<ProjectRespondDto[]> {
    return (await this.neonService.db`
    SELECT * FROM projects
    `) as ProjectRespondDto[];
  }

  async addProject(project: Project): Promise<void> {
    const { title, status } = project;

    await this.neonService.db`
    INSERT INTO projects (title, status) VALUES (${title}, ${status})`;
  }

  async deleteProject(projectId: number): Promise<void> {
    await this.neonService.db`
    DELETE FROM projects WHERE id = ${projectId}`;
  }
}
