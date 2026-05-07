import {
  AGConnectCloudDBExceptionCode,
  CloudDBZoneQuery,
} from "@hw-agconnect/database";

import Agconnect from "@hw-agconnect/api";

import { SGULabor_setting } from "@/common/js/dao/model/SGULabor_setting";

import { getCloudDBZone } from "@/common/js/config/agcConfig/agcConfig.js";

let listenerHandler = null;
let subscribePromise = null;
let signInPromise = null;
let settingChangeCallback = null;
let subscribedSettingKey = "privacy";

function getExceptionCode(e) {
  if (!e) {
    return AGConnectCloudDBExceptionCode.Ok;
  }

  return typeof e.getCode === "function" ? e.getCode() : e.code;
}

async function ensureLogin() {
  if (signInPromise) {
    return signInPromise;
  }

  signInPromise = (async () => {
    const currentUser = await Agconnect.auth().getCurrentUser();
    if (currentUser) {
      return currentUser;
    }

    return Agconnect.auth().signInAnonymously();
  })();

  try {
    return await signInPromise;
  } catch (e) {
    signInPromise = null;
    throw e;
  }
}

const onSnapshotListener = {
  onSnapshot: async (snapshot, e) => {
    try {
      if (getExceptionCode(e) !== AGConnectCloudDBExceptionCode.Ok) {
        console.error("subscribeSnapshot error");
        console.error(e);
        return;
      }

      console.log("subscribeSnapshot success");
      if (snapshot) {
        console.log(normalizeSettingObjects(snapshot.getSnapshotObjects()));
        console.log(normalizeSettingObjects(snapshot.getUpsertedObjects()));
        console.log(normalizeSettingObjects(snapshot.getDeletedObjects()));
      }

      await notifySettingChange(subscribedSettingKey);
    } catch (error) {
      console.error("handle subscribeSnapshot failed");
      console.error(error);
    }
  },
};

function createSettingQuery(key) {
  return CloudDBZoneQuery.where(SGULabor_setting).equalTo("key", key);
}

function getSnapshotObjects(snapshot) {
  if (!snapshot) {
    return [];
  }

  if (typeof snapshot.getSnapshotObjects === "function") {
    return snapshot.getSnapshotObjects();
  }

  return snapshot.snapshotObjects || [];
}

function normalizeSettingObjects(objects) {
  return objects.map((item) => ({
    key: item.getKey ? item.getKey() : item.key,
    value: item.getValue ? item.getValue() : item.value,
  }));
}

async function subscribeSnapshot(callback) {
  return subscribeSetting("privacy", callback);
}

async function subscribeSetting(key, callback) {
  subscribedSettingKey = key;
  settingChangeCallback = callback;

  if (listenerHandler) {
    await notifySettingChange(subscribedSettingKey);
    return listenerHandler;
  }

  if (subscribePromise) {
    return subscribePromise;
  }

  subscribePromise = doSubscribeSetting(subscribedSettingKey);

  try {
    listenerHandler = await subscribePromise;
    return listenerHandler;
  } catch (e) {
    subscribePromise = null;
    throw e;
  }
}

async function doSubscribeSetting(key) {
  try {
    await ensureLogin();

    const cloudDBZone = await getCloudDBZone();
    const query = createSettingQuery(key);
    console.log("subscribeSnapshot query conditions");
    console.log(query.getQueryConditions());

    await notifySettingChange(key);

    return await cloudDBZone.subscribeSnapshot(query, onSnapshotListener);
  } catch (e) {
    console.error("subscribeSnapshot error");
    console.error(e);
    throw e;
  }
}

async function removeSnapshot() {
  if (!listenerHandler) {
    return;
  }

  try {
    await listenerHandler.remove();
  } finally {
    listenerHandler = null;
    subscribePromise = null;
  }
}

async function querySetting(key) {
  await ensureLogin();

  const cloudDBZone = await getCloudDBZone();
  const snapshot = await cloudDBZone.executeQuery(createSettingQuery(key));
  const objects = normalizeSettingObjects(getSnapshotObjects(snapshot));

  console.log("querySetting success", key);
  console.log(objects);

  return objects;
}

async function notifySettingChange(key) {
  const objects = await querySetting(key);

  if (typeof settingChangeCallback === "function") {
    settingChangeCallback(objects);
  }

  return objects;
}

export default {
  subscribeSnapshot,
  subscribeSetting,
  removeSnapshot,
  querySetting,
};
