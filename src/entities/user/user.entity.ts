import { compare, hash } from "bcryptjs";

export class User {
  private _password: string;

  constructor(
    private readonly _login: string,
    private readonly _email: string,
    private readonly _firstName: string,
    private readonly _lastName: string,
    private readonly _surname: string | null,
    private readonly _role: string,
    private readonly _id?: string,
    passwordHash?: string,
  ) {
    if (!!passwordHash && passwordHash.length) {
      this._password = passwordHash;
    }
  }

  get login() {
    return this._login;
  }

  get password() {
    return this._password;
  }

  get email() {
    return this._email;
  }
  get firstName() {
    return this._firstName;
  }

  get lastName() {
    return this._lastName;
  }
  get surname() {
    return this._surname;
  }
  get role() {
    return this._role;
  }
  get id() {
    return this._id;
  }

  public async setPassword(
    password: string,
    salt: string | number,
  ): Promise<void> {
    this._password = await hash(password, salt);
  }

  public async comparePassword(password: string): Promise<boolean> {
    return await compare(password, this._password);
  }
}
