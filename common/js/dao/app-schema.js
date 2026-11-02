import configSchema from "./model/json/SGULabor_config.json";
import laborLocationSchema from "./model/json/SGULabor_laborLocation.json";
import listenerSchema from "./model/json/SGULabor_listener.json";

const schemas = [configSchema, laborLocationSchema, listenerSchema];

export default {
  schemaVersion: Math.max(...schemas.map((schema) => schema.schemaVersion)),
  objectTypes: schemas.flatMap((schema) => schema.objectTypes),
  permissions: schemas.flatMap((schema) => schema.permissions),
};
