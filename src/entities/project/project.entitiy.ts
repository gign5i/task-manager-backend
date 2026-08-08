export class Project {
  constructor(
    private readonly _title: string,
    private readonly _status: string,
  ) {}

  get title() {
    return this._title;
  }

  get status() {
    return this._status;
  }
}
