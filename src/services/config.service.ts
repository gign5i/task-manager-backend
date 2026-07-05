import { IConfigService } from "@/types/config.service.interface";
import { inject, injectable } from "inversify";
import { config, DotenvConfigOutput, DotenvParseOutput } from "dotenv";
import { TYPES } from "@/types";
import { LoggerService } from "@/services/logger.service";

// NOTE: Конфиг сервис для чтения информации из енв
@injectable()
export class ConfigService implements IConfigService {
  private readonly config: DotenvParseOutput;

  constructor(@inject(TYPES.LoggerService) private logger: LoggerService) {
    const result: DotenvConfigOutput = config();

    if (result.error) {
      this.logger.error(
        "[[ConfigService] | ERROR | Something went wrong or .env doesn't exist]",
        result.error,
      );
    }

    this.logger.log(
      `[[ConfigService] | SUCCESS | .env has been successfully read]`,
    );
    this.config = result.parsed as DotenvParseOutput;
  }

  get(key: string): string {
    return this.config[key];
  }
}
