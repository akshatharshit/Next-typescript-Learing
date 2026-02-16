import { env } from "./config/env";
import { app } from "./app/app";
import { connectDB } from "./config/db";

async function startServer() {
  await connectDB();

  app.listen(env.PORT, () => {
    console.log(`✅ Backend running on port ${env.PORT}`);
  });
}

startServer();
