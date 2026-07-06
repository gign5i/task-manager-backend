import { IsDate, IsString } from "class-validator";
import { UserDto } from "@/entities/user/dto/user.dto";

export class UserRegisterDto extends UserDto {
  @IsString({ message: "password is required" })
  password: string;
}
