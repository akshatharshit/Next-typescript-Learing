import express from "express";
import cors from "cors";
import routes from "../routes/inedx";
export const app = express();


app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
);


// app.use((req, res, next) => {
//   console.log("➡️ Request:", req.method, req.url);
//   next();
// });





// ✅ RAW body ONLY for Clerk webhook
app.use("/api/webhooks/clerk", express.raw({ type: "application/json" }));


// ✅ JSON for everything else
app.use(express.json());

app.use(routes);
