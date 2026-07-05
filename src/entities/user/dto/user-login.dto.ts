import { IsEmail, IsString } from "class-validator";

export class UserLoginDto {
  @IsString({ message: "login is required" })
  login: string;

  @IsString({ message: "password is required" })
  password: string;
}
