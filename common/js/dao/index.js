import Client from "./client.js";
import { SGULabor_config } from "./model/js/SGULabor_config.js";
import { SGULabor_laborLocation } from "./model/js/SGULabor_laborLocation.js";
import { SGULabor_listener } from "./model/js/SGULabor_listener.js";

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
    version: getField(object, "getVersion", "version"),
  };
}

function normalizeListener(object) {
  return {
    key: getField(object, "getKey", "key"),
    version: getField(object, "getVersion", "version"),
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

  const configs = await queryConfig(key);
  const initialConfig = configs[0];
  let deliveredVersion = initialConfig?.version;
  let processing = Promise.resolve();

  await onChange(initialConfig?.value);

  return Client.subscribe(
    SGULabor_listener,
    (query) => {
      query.equalTo("key", key);
    },
    (objects) => {
      const listener = objects.map(normalizeListener)[0];

      if (
        !listener ||
        (deliveredVersion !== undefined && listener.version <= deliveredVersion)
      ) {
        return processing;
      }

      processing = processing
        .catch(() => {})
        .then(async () => {
          if (
            deliveredVersion !== undefined &&
            listener.version <= deliveredVersion
          ) {
            return;
          }

          console.log("触发云数据库配置更新", {
            key,
            version: listener.version,
          });

          const versionedConfigs = await Client.query(
            SGULabor_config,
            (query) => {
              query.equalTo("key", key);
              query.equalTo("version", listener.version);
            },
          );
          const config = versionedConfigs.map(normalizeConfig)[0];

          if (!config) {
            throw new Error(
              `Cloud DB config not found: key=${key}, version=${listener.version}`,
            );
          }

          await onChange(config.value);
          deliveredVersion = config.version;
        });

      return processing;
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
