import { TaskParticipantDto } from "@/entities/task_participants/dto/task-participant.dto";
import { IsDate, IsEmail, IsNumber, IsString } from "class-validator";

// export class TaskParticipantRespondDto extends TaskParticipantDto {
//   @IsNumber()
//   id: number;
//
//   @IsDate({ message: "createdAt is required" })
//   created_at: Date;
//
//   @IsDate({ message: "updatedAt is required" })
//   updated_at: Date;
// }

export class TaskParticipantRespondDto {
  @IsNumber()
  id: number;

  @IsString()
  firstName: string;

  @IsString()
  updated_at: string;

  @IsString()
  @IsEmail()
  email: string;
}
