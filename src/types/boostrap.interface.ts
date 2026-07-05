import { Container } from "inversify";
import { App } from "@/app";

export interface IBoostrapReturn {
  appContainer: Container;
  app: App;
}
