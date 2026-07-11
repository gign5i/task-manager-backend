export {};

declare global {
  namespace Express {
    interface Request {
      user?: {
        login: string;
        id: string;
      };
    }
  }
}
