import { TaskDto } from "@/entities/task/dto/task.dto";

export class Task {
  constructor(
    private readonly _title: string,
    private readonly _description: string,
    private readonly _author: string,
    private readonly _status: string,
    private readonly _type: string,
    private readonly _comments?: TaskDto[],
  ) {}

  get title() {
    return this._title;
  }
  get description() {
    return this._description;
  }
  get status() {
    return this._status;
  }
  get author() {
    return this._author;
  }
  get type() {
    return this._type;
  }
  get comments() {
    return this?._comments ?? null;
  }
}
