import { app } from "./app";
import { env } from "./config/env";

app.listen({ port: env.PORT }, (err) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${env.PORT}`);
});
