import { IsNumber } from "class-validator";

export class TaskParticipantDto {
  @IsNumber()
  task_id: number;
  user_id: number;
}
