import { UserLoginDto } from "@/entities/user/dto/user-login.dto";
import { UserRegisterDto } from "@/entities/user/dto/user-register.dto";
import { User } from "@/entities/user/user.entity";
import { UserRespondDto } from "@/entities/user/dto/user-respond.dto";

export interface IUserService {
  validateUser: (user: UserLoginDto) => Promise<boolean>;
  createUser: (user: UserRegisterDto) => Promise<UserRespondDto | null>;
  getUser: (login: string) => Promise<User | null>; // TODO: заменить на соответствующий тип полноценного объекта пользователя
}
