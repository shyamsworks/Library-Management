import { app } from "./app";
import { ConnectDB } from "./config/db";
import { ENV } from "./config/env";

(async () => {
  await ConnectDB();
  app.listen(ENV.PORT, () => {
    console.log(`Server started on http://localhost:${ENV.PORT}`);
  });
})();