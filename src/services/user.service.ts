import { IUserService } from "@/types/user.service.interface";
import { inject, injectable } from "inversify";
import { TYPES } from "@/types";
import { IConfigService } from "@/types/config.service.interface";
import { UserLoginDto } from "@/entities/user/dto/user-login.dto";
import { UserRegisterDto } from "@/entities/user/dto/user-register.dto";
import { User } from "@/entities/user/user.entity";
import { IsEmail, IsString } from "class-validator";

const mock = {
  login: "gign5i",

  password: "123456",

  email: "gign5i@gmail.com",

  firstName: "mike",

  lastName: "bazovsky",

  surname: "georgevich",
};

@injectable()
export class UserService implements IUserService {
  constructor(
    @inject(TYPES.ConfigService) private configService: IConfigService,
    // TODO: Добавить репозиторий юзера, после подключения бд
  ) {}

  async validateUser(user: UserLoginDto) {
    const { login, password } = user;

    const existedUser = mock.login === login ? mock : null;
    if (!existedUser) return false;

    const newUser = new User(
      existedUser.login,
      existedUser.firstName,
      existedUser.password,
    );

    return newUser.comparePassword(password);
  }
  async createUser(user: UserRegisterDto) {
    const { login, password } = user;

    const isUserExist = await this.validateUser(user);

    if (!isUserExist) return null;

    const newUser = new User(login, password);
    const salt = this.configService.get("SALT");
    await newUser.setPassword(password, salt);
  }
  async getUser(login: string) {
    return login;
  }
}
