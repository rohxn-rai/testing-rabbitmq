import express, { json } from "express";

const app = express();

app.set("trust proxy", true);

app.use(json());

export { app };
