import { compare, hash } from "bcryptjs";

export class User {
  private _password: string;

  constructor(
    private readonly _login: string,
    private readonly _name: string,
    passwordHash?: string,
  ) {
    if (!!passwordHash && passwordHash.length) {
      this._password = passwordHash;
    }
  }

  get login() {
    return this._login;
  }

  get name() {
    return this._name;
  }

  get password() {
    return this._password;
  }

  public async setPassword(password: string, salt: string): Promise<void> {
    this._password = await hash(password, salt);
  }

  public async comparePassword(password: string): Promise<boolean> {
    return await compare(password, this._password);
  }
}
