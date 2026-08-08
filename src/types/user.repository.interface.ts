import { User } from "@/entities/user/user.entity";
import { UserRespondDto } from "@/entities/user/dto/user-respond.dto";
import { UsersInfoRespondDto } from "@/entities/user/dto/users-info-respond.dto";

export interface IUserRepository {
  create: (user: User) => Promise<UserRespondDto>;
  find: (login: string) => Promise<User | null>;
  getAll: () => Promise<UsersInfoRespondDto[] | null>;
}
