import { IsEmail, IsString } from "class-validator";

export class UserRegisterDto {
  @IsEmail({}, { message: "Email is required" })
  email: string;

  @IsString({ message: "Login is required" })
  login: string;

  @IsString({ message: "firstName is required" })
  firstName: string;

  @IsString({ message: "lastName is required" })
  lastName: string;

  @IsString({ message: "password is required" })
  password: string;

  surname: string;
}
