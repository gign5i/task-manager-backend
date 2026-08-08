import { TYPES } from "@/types";
import { inject, injectable } from "inversify";
import { IConfigService } from "@/types/config.service.interface";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { ILoggerService } from "@/types/logger.service.interface";
import { INeonService } from "@/types/neon.service.interface";

@injectable()
export class NeonService implements INeonService {
  db: NeonQueryFunction<any, any>;
  constructor(
    @inject(TYPES.ConfigService) private configService: IConfigService,
    @inject(TYPES.LoggerService) private loggerService: ILoggerService,
  ) {
    this.db = neon(this.configService.get("DATABASE_URL"));
  }

  async initDB() {
    try {
      // Users

      await this.db`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        login VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        first_name VARCHAR(255),
        last_name VARCHAR(255),
        surname VARCHAR(255),
        role VARCHAR(255),
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        `.then(() => {
        this.loggerService.log("[NeonService | users]: table is created");
      });

      // Projects

      await this.db`
        CREATE TABLE IF NOT EXISTS projects(
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        status VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `.then(() => {
        this.loggerService.log("[NeonService | projects]: table is created");
      });

      // Tasks

      await this.db`
       CREATE TABLE IF NOT EXISTS tasks(
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description VARCHAR(255) NOT NULL,
        author_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
        project_id INTEGER REFERENCES projects(id) ON DELETE SET NULL,
        author VARCHAR(255) NOT NULL,
        status VARCHAR(255) NOT NULL,
        type VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `.then(() => {
        this.loggerService.log("[NeonService | tasks]: table is created");
      });

      // Comments

      await this.db`
       CREATE TABLE IF NOT EXISTS comments(
        id SERIAL PRIMARY KEY,
        task_id INTEGER NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        content VARCHAR(255) NOT NULL,
        author VARCHAR(255) NOT NULL,
        status VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        `.then(() => {
        this.loggerService.log("[NeonService | comments]: table is created");
      });

      // Task_participants

      await this.db`
       CREATE TABLE IF NOT EXISTS task_participants(
        id SERIAL PRIMARY KEY,
        task_id INTEGER REFERENCES tasks(id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        `.then(() => {
        this.loggerService.log(
          "[NeonService | task_participants]: table is created",
        );
      });

      this.loggerService.log("[NeonService] database is connected]");
    } catch (e) {
      this.loggerService.error(
        "[NeonService] initialized database table has been failed]",
      );
    }
  }
}
