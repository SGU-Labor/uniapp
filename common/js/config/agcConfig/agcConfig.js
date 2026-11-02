import Agconnect from "@hw-agconnect/api";
import "@hw-agconnect/storage/dist/index.wx.js";
import "@hw-agconnect/network/dist/index.wx.js";
// UniApp 会优先解析 browser 入口，小程序必须显式使用微信版 Cloud DB。
import {
  AGConnectCloudDB,
  CloudDBZoneConfig,
} from "@hw-agconnect/database/dist/index.js";
import { default as schema } from "@/common/js/dao/app-schema";

const agConnectConfig = {
  agcgw: {
    url: "connect-drcn.dbankcloud.cn",
    backurl: "connect-drcn.hispace.hicloud.com",
    websocketurl: "connect-ws-drcn.hispace.dbankcloud.cn",
    websocketbackurl: "connect-ws-drcn.hispace.dbankcloud.com",
  },
  agcgw_all: {
    SG: "connect-dra.dbankcloud.cn",
    SG_back: "connect-dra.hispace.hicloud.com",
    CN: "connect-drcn.dbankcloud.cn",
    CN_back: "connect-drcn.hispace.hicloud.com",
    RU: "connect-drru.hispace.dbankcloud.ru",
    RU_back: "connect-drru.hispace.dbankcloud.cn",
    DE: "connect-dre.dbankcloud.cn",
    DE_back: "connect-dre.hispace.hicloud.com",
  },
  websocketgw_all: {
    SG: "connect-ws-dra.hispace.dbankcloud.cn",
    SG_back: "connect-ws-dra.hispace.dbankcloud.com",
    CN: "connect-ws-drcn.hispace.dbankcloud.cn",
    CN_back: "connect-ws-drcn.hispace.dbankcloud.com",
    RU: "connect-ws-drru.hispace.dbankcloud.ru",
    RU_back: "connect-ws-drru.hispace.dbankcloud.cn",
    DE: "connect-ws-dre.hispace.dbankcloud.cn",
    DE_back: "connect-ws-dre.hispace.dbankcloud.com",
  },
  client: {
    cp_id: "260086000089846836",
    product_id: "388421841221594930",
    client_id: "1208824730740608896",
    client_secret:
      "24DDC3761D555E0207BEEAF8DDFCC469AE429C140AF5F5EA660D9D034C2B0F35",
    project_id: "388421841221594930",
    app_id: "172249065902635230",
    api_key:
      "DAEDAIKPJMsyT0D02fn+VZD6R2DhHaA6DC3XWkjseD1D2kqm/oLOyfmG6vD+yF5k+5Y32Fm5ECRIGaJ86qhdKyb7dPe/bOt64DqbGA==",
  },
  oauth_client: {
    client_id: "108884455",
    client_type: 7,
  },
  app_info: {
    app_id: "172249065902635230",
  },
  service: {
    analytics: {
      collector_url:
        "datacollector-drcn.dt.hicloud.com,datacollector-drcn.dt.dbankcloud.cn",
      collector_url_cn:
        "datacollector-drcn.dt.hicloud.com,datacollector-drcn.dt.dbankcloud.cn",
      collector_url_de:
        "datacollector-dre.dt.hicloud.com,datacollector-dre.dt.dbankcloud.cn",
      collector_url_ru:
        "datacollector-drru.dt.dbankcloud.ru,datacollector-drru.dt.hicloud.com",
      collector_url_sg:
        "datacollector-dra.dt.hicloud.com,datacollector-dra.dt.dbankcloud.cn",
      resource_id: "p1",
      channel_id: "",
    },
    ml: {
      mlservice_url:
        "ml-api-drcn.ai.dbankcloud.com,ml-api-drcn.ai.dbankcloud.cn",
    },
    cloudstorage: {
      storage_url: "https://agc-storage-drcn.platform.dbankcloud.cn",
      storage_url_ru: "https://agc-storage-drru.cloud.huawei.ru",
      storage_url_sg: "https://ops-dra.agcstorage.link",
      storage_url_de: "https://ops-dre.agcstorage.link",
      storage_url_cn: "https://agc-storage-drcn.platform.dbankcloud.cn",
      storage_url_ru_back: "https://agc-storage-drru.cloud.huawei.ru",
      storage_url_sg_back: "https://agc-storage-dra.cloud.huawei.asia",
      storage_url_de_back: "https://agc-storage-dre.cloud.huawei.eu",
      storage_url_cn_back: "https://agc-storage-drcn.cloud.huawei.com.cn",
    },
    search: {
      url: "https://search-drcn.cloud.huawei.com",
    },
    edukit: {
      edu_url: "edukit.cloud.huawei.com.cn",
      dh_url: "edukit.cloud.huawei.com.cn",
    },
  },
  region: "CN",
  configuration_version: "3.0",
};

// 初始化AGC
Agconnect.instance().configInstance(agConnectConfig);
AGConnectCloudDB.initialize(agConnectConfig);
const agcCloudDB = AGConnectCloudDB.getInstance();
agcCloudDB.createObjectType(schema);

let cloudDBZone = null;
let cloudDBZonePromise = null;

export async function getCloudDBZone() {
  if (cloudDBZone) {
    return cloudDBZone;
  }

  if (cloudDBZonePromise) {
    return cloudDBZonePromise;
  }

  try {
    const config = new CloudDBZoneConfig("SGULabor");
    cloudDBZonePromise = agcCloudDB.openCloudDBZone(config);
    cloudDBZone = await cloudDBZonePromise;
    return cloudDBZone;
  } catch (e) {
    cloudDBZonePromise = null;
    console.error("open zone fail");
    console.error(e);
    throw e;
  }
}

export function closeCloudDBZone() {
  if (!cloudDBZone) {
    return;
  }

  agcCloudDB.closeCloudDBZone(cloudDBZone);
  cloudDBZone = null;
  cloudDBZonePromise = null;
}
