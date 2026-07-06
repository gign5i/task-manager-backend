import { NeonQueryFunction } from "@neondatabase/serverless";

export interface INeonService {
  initDB: () => Promise<void>;
  db: NeonQueryFunction<any, any>;
}
