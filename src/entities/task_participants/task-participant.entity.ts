export class TaskParticipant {
  constructor(
    private readonly _task_id: number,
    private readonly _user_id: number,
  ) {}

  get task_id() {
    return this._task_id;
  }

  get user_id() {
    return this._user_id;
  }
}
