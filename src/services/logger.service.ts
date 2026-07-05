import { ILoggerService } from "@/types/logger.service.interface";
import { Logger } from "tslog";
import { injectable } from "inversify";

// NOTE: Логгер сервис
@injectable()
export class LoggerService implements ILoggerService {
  public logger: Logger;

  constructor() {
    this.logger = new Logger({
      displayInstanceName: false,
      displayLoggerName: false,
      displayFilePath: "hidden",
      displayFunctionName: false,
    });
  }

  log(...args: unknown[]): void {
    this.logger.info(...args);
  }

  error(...args: unknown[]): void {
    this.logger.error(...args);
  }

  warn(...args: unknown[]): void {
    this.logger.warn(...args);
  }
}
