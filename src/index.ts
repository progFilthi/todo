import express from "express";
import cors from "cors";
import { todoRoutes } from "./routes/todo.route";

const app = express();
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (_, res) => {
  res.status(200).json({ Msg: "Server is healthy ..." });
});

app.use("/api/v1/todos", todoRoutes);

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`App is listening on http://localhost:${port}`);
});
