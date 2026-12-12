import Ajv from "ajv";
import schema from "./assessment.schema.json" with { type: "json" };
export const valid = new Ajv().compile(schema);
