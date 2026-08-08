export const TYPES = {
  Application: Symbol.for("Application"),
  ConfigService: Symbol.for("ConfigService"),
  LoggerService: Symbol.for("LoggerService"),
  UserController: Symbol.for("UserController"),
  UserService: Symbol.for("UserService"),
  NeonService: Symbol.for("NeonService"),
  UserRepository: Symbol.for("UserRepository"),

  TaskRepository: Symbol.for("TaskRepository"),
  TaskService: Symbol.for("TaskService"),
  TaskController: Symbol.for("TaskController"),

  CommentRepository: Symbol.for("CommentRepository"),
  CommentService: Symbol.for("CommentService"),
  CommentController: Symbol.for("CommentController"),

  ProjectRepository: Symbol.for("ProjectRepository"),
  ProjectService: Symbol.for("ProjectService"),
  ProjectController: Symbol.for("ProjectController"),

  ExceptionFilter: Symbol.for("ExceptionFilter"),
  AuthMiddleware: Symbol.for("AuthMiddleware"),
};
