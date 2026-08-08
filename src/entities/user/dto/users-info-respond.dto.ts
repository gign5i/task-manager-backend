import { IsNumber, IsString } from "class-validator";

export class UsersInfoRespondDto {
  @IsNumber()
  id: number;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsString()
  email: string;

  @IsString()
  role: string;
}
