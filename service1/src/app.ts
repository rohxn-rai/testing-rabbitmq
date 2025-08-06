import express, { json } from "express";
import rabbitMQ from "./wrapper";

const app = express();

app.set("trust proxy", true);

app.use(json());

rabbitMQ.setupServiceQueue("testing", "ticket", "fanout");

export { app };
