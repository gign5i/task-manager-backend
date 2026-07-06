import { UserDto } from "@/entities/user/dto/user.dto";
import { IsDate, IsNumber } from "class-validator";

export class UserRespondDto extends UserDto {
  @IsNumber()
  id: number;

  @IsDate({ message: "createdAt is required" })
  createdAt: Date;

  @IsDate({ message: "updatedAt is required" })
  updatedAt: Date;
}
