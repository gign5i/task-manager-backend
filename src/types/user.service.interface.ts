import { UserLoginDto } from "@/entities/user/dto/user-login.dto";
import { UserRegisterDto } from "@/entities/user/dto/user-register.dto";

export interface IUserService {
  validateUser: (user: UserLoginDto) => Promise<boolean>;
  createUser: (user: UserRegisterDto) => Promise<any | null>;
  getUser: (login: string) => Promise<any | null>; // TODO: заменить на соответствующий тип полноценного объекта пользователя
}
