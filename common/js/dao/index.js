import Client from "./client.js";
import { SGULabor_config } from "./model/js/SGULabor_config.js";
import { SGULabor_laborLocation } from "./model/js/SGULabor_laborLocation.js";

function requirePrimaryKey(name, value) {
  if (typeof value !== "string" || value.length === 0) {
    throw new TypeError(`${name} must be a non-empty string`);
  }
}

function getField(object, getterName, fieldName) {
  return typeof object[getterName] === "function"
    ? object[getterName]()
    : object[fieldName];
}

function normalizeConfig(object) {
  return {
    key: getField(object, "getKey", "key"),
    value: getField(object, "getValue", "value"),
  };
}

function normalizeLaborLocation(object) {
  return {
    id: getField(object, "getId", "id"),
    longitude: getField(object, "getLongitude", "longitude"),
    latitude: getField(object, "getLatitude", "latitude"),
    updateTime: getField(object, "getUpdateTime", "updateTime"),
  };
}

async function queryConfig(key) {
  requirePrimaryKey("key", key);

  const objects = await Client.query(SGULabor_config, (query) => {
    query.equalTo("key", key);
  });

  return objects.map(normalizeConfig);
}

async function getConfigValue(key) {
  const configs = await queryConfig(key);
  return configs[0]?.value;
}

async function subscribeConfigValue(key, onChange, onError) {
  requirePrimaryKey("key", key);

  return Client.subscribe(
    SGULabor_config,
    (query) => {
      query.equalTo("key", key);
    },
    (objects) => {
      const configs = objects.map(normalizeConfig);
      return onChange(configs[0]?.value);
    },
    onError,
  );
}

async function queryLaborLocation(id) {
  requirePrimaryKey("id", id);

  const objects = await Client.query(SGULabor_laborLocation, (query) => {
    query.equalTo("id", id);
  });

  return objects.map(normalizeLaborLocation);
}

async function getLaborLocation(id) {
  const locations = await queryLaborLocation(id);
  return locations[0];
}

export default {
  queryConfig,
  getConfigValue,
  subscribeConfigValue,
  queryLaborLocation,
  getLaborLocation,
};
