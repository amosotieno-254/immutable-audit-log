import express from "express";
import swaggerUi from "swagger-ui-express";
import yaml from "js-yaml";
import fs from "fs";

const app = express();

app.use(express.json());

const openApiDoc = yaml.load(
  fs.readFileSync("./src/docs/openapi.yaml", "utf8"),
);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
