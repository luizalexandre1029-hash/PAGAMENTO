import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.static("public")); // serve index.html e pix.png

app.listen(3000, ()=>console.log("Servidor rodando em http://localhost:3000"));
