import {
  AGConnectCloudDBExceptionCode,
  CloudDBZoneQuery,
} from "@hw-agconnect/database";

import { SGULabor_setting } from "@/common/js/dao/model/SGULabor_setting";

import { getCloudDBZone } from "@/common/js/config/agcConfig/agcConfig.js";

const onSnapshotListener = {
  onSnapshot: (snapshot, e) => {
    if (
      e !== null &&
      e !== undefined &&
      e.code !== AGConnectCloudDBExceptionCode.Ok
    ) {
      console.error("subscribeSnapshot error");
      console.error(e);
      return;
    }

    console.log("subscribeSnapshot success");
    console.log(snapshot.getSnapshotObjects());
    console.log(snapshot.getUpsertedObjects());
    console.log(snapshot.getDeletedObjects());
  },
};

async function subscribeSnapshot() {
  try {
    const cloudDBZone = await getCloudDBZone();
    const query = CloudDBZoneQuery.where(SGULabor_setting);
    query.equalTo("key", "privacy");
    const listenerHandler = await cloudDBZone.subscribeSnapshot(
      query,
      onSnapshotListener,
    );
    return listenerHandler;
  } catch (e) {
    console.error("subscribeSnapshot error");
    console.error(e);
  }
}

export default {
  subscribeSnapshot,
};
