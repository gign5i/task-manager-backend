import { IsDate, IsEmail, IsOptional, IsString } from "class-validator";

export class UserDto {
  @IsEmail({}, { message: "Email is not valid" })
  email: string;

  @IsString({ message: "Login is required" })
  login: string;

  @IsString({ message: "firstName is required" })
  firstName: string;

  @IsString({ message: "lastName is required" })
  lastName: string;

  @IsString({ message: "role is required" })
  role: string;

  @IsString()
  @IsOptional()
  surname: string;
}
