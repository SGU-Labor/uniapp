import Agconnect from "@hw-agconnect/api";
import { CloudDBZoneQuery } from "@hw-agconnect/database";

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

async function query(model, buildQuery) {
  await ensureLogin();

  const cloudDBZone = await getCloudDBZone();
  const cloudDBQuery = CloudDBZoneQuery.where(model);

  if (typeof buildQuery === "function") {
    buildQuery(cloudDBQuery);
  }

  const snapshot = await cloudDBZone.executeQuery(cloudDBQuery);
  return getSnapshotObjects(snapshot);
}

export default {
  query,
};
