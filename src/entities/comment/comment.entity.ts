export class CommentEntity {
  constructor(
    private readonly _content: string,
    private readonly _author: string,
    private readonly _status: string,
  ) {}

  get content() {
    return this._content;
  }
  get author() {
    return this._author;
  }
  get status() {
    return this._status;
  }
}
