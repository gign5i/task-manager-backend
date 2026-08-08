import { IUserService } from "@/types/user.service.interface";
import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { IConfigService } from "@/types/config.service.interface";
import { UserLoginDto } from "@/entities/user/dto/user-login.dto";
import { UserRegisterDto } from "@/entities/user/dto/user-register.dto";
import { User } from "@/entities/user/user.entity";

import { IUserRepository } from "@/types/user.repository.interface";
import { UsersInfoRespondDto } from "@/entities/user/dto/users-info-respond.dto";

@injectable()
export class UserService implements IUserService {
  constructor(
    @inject(TYPES.ConfigService) private configService: IConfigService,
    @inject(TYPES.UserRepository) private usersRepository: IUserRepository,
  ) {}

  async validateUser(user: UserLoginDto) {
    const { login, password } = user;

    const existedUser = await this.usersRepository.find(login);
    if (!existedUser) return false;

    return existedUser.comparePassword(password);
  }
  async createUser(user: UserRegisterDto) {
    const { email, firstName, lastName, surname, login, password } = user;

    const existedUser = await this.usersRepository.find(login);

    if (existedUser) return null;

    const newUser = new User(login, email, firstName, lastName, surname, login);
    const salt = this.configService.get("SALT");
    let saltRounds = parseInt(salt);
    if (isNaN(saltRounds) || saltRounds > 15) {
      saltRounds = 10;
    }
    await newUser.setPassword(password, saltRounds);
    console.log(newUser);
    return await this.usersRepository.create(newUser);
  }
  async getUser(login: string) {
    return await this.usersRepository.find(login);
  }

  async getAll(): Promise<UsersInfoRespondDto[] | null> {
    return await this.usersRepository.getAll();
  }
}
