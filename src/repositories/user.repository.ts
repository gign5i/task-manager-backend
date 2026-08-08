import { IUserRepository } from "@/types/user.repository.interface";
import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { INeonService } from "@/types/neon.service.interface";
import { UserRegisterDto } from "@/entities/user/dto/user-register.dto";
import { User } from "@/entities/user/user.entity";
import { UserService } from "@/services/user.service";
import { UserRespondDto } from "@/entities/user/dto/user-respond.dto";
import { UsersInfoRespondDto } from "@/entities/user/dto/users-info-respond.dto";

@injectable()
export class UserRepository implements IUserRepository {
  constructor(@inject(TYPES.NeonService) private neonService: INeonService) {}

  async create(user: User) {
    const { firstName, lastName, role, surname, login, password, email } = user;

    const result = (await this.neonService.db`
    INSERT INTO users (email, login, first_name, last_name, password, surname, role)
    VALUES (${email}, ${login}, ${firstName}, ${lastName}, ${password}, ${surname}, ${role})
    RETURNING id, email, login, first_name as "firstName", last_name as "lastName", surname, role, created_at, updated_at
    `) as any[];

    return result[0];
  }
  async find(login: string) {
    const existedUser = (await this.neonService.db`
    SELECT id, email, login, first_name as "firstName", last_name as "lastName", password, surname, role, created_at, updated_at
    FROM users
    WHERE login = ${login};
    `) as any[];
    const result = existedUser[0];

    if (!result) return null;

    return new User(
      result.login,
      result.email,
      result.firstName,
      result.lastName,
      result.surname,
      result.role,
      result.id,
      result.password,
    );
  }

  async getAll(): Promise<UsersInfoRespondDto[] | null> {
    const result = (await this.neonService.db`
    SELECT id, first_name as "firstName", last_name as "lastName", role, email 
    FROM users
    `) as UsersInfoRespondDto[];

    if (!result) return null;

    return result;
  }
}
