import { UserRegisterDto } from "@/entities/user/dto/user-register.dto";
import { User } from "@/entities/user/user.entity";
import { UserRespondDto } from "@/entities/user/dto/user-respond.dto";

export interface IUserRepository {
  create: (user: User) => Promise<UserRespondDto>;
  find: (login: string) => Promise<User | null>;
}
