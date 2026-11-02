import Agconnect from "@hw-agconnect/api";
import {
  AGConnectCloudDBExceptionCode,
  CloudDBZoneQuery,
} from "@hw-agconnect/database/dist/index.js";

import { getCloudDBZone } from "@/common/js/config/agcConfig/agcConfig.js";

let signInPromise = null;

async function ensureLogin() {
  const currentUser = await Agconnect.auth().getCurrentUser();
  if (currentUser) {
    return currentUser;
  }

  if (!signInPromise) {
    signInPromise = Agconnect.auth().signInAnonymously();
  }

  const currentSignInPromise = signInPromise;

  try {
    return await currentSignInPromise;
  } finally {
    if (signInPromise === currentSignInPromise) {
      signInPromise = null;
    }
  }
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

function createQuery(model, buildQuery) {
  const cloudDBQuery = CloudDBZoneQuery.where(model);

  if (typeof buildQuery === "function") {
    buildQuery(cloudDBQuery);
  }

  return cloudDBQuery;
}

function getExceptionCode(error) {
  if (!error) {
    return AGConnectCloudDBExceptionCode.Ok;
  }

  return typeof error.getCode === "function" ? error.getCode() : error.code;
}

function handleSubscriptionError(error, onError) {
  if (typeof onError === "function") {
    onError(error);
    return;
  }

  console.error("Cloud DB subscription failed");
  console.error(error);
}

async function query(model, buildQuery) {
  await ensureLogin();

  const cloudDBZone = await getCloudDBZone();
  const cloudDBQuery = createQuery(model, buildQuery);
  const snapshot = await cloudDBZone.executeQuery(cloudDBQuery);
  return getSnapshotObjects(snapshot);
}

async function subscribe(model, buildQuery, onChange, onError) {
  await ensureLogin();

  const cloudDBZone = await getCloudDBZone();
  const cloudDBQuery = createQuery(model, buildQuery);

  return cloudDBZone.subscribeSnapshot(cloudDBQuery, {
    onSnapshot(snapshot, error) {
      if (getExceptionCode(error) !== AGConnectCloudDBExceptionCode.Ok) {
        handleSubscriptionError(error, onError);
        return;
      }

      try {
        Promise.resolve(onChange(getSnapshotObjects(snapshot))).catch(
          (callbackError) => {
            handleSubscriptionError(callbackError, onError);
          },
        );
      } catch (callbackError) {
        handleSubscriptionError(callbackError, onError);
      }
    },
  });
}

export default {
  query,
  subscribe,
};
