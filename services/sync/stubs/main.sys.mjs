/* ABrowser: inert stand-in for a Firefox Sync module.  Sync is compiled out
 * (MOZ_SERVICES_SYNC unset); this keeps callers working while reporting a
 * browser where Sync was never set up.  No network, account or storage code. */

import { Svc, Utils } from "resource://services-sync/util.sys.mjs";
import { CLIENT_NOT_CONFIGURED } from "resource://services-sync/constants.sys.mjs";

const clientsEngine = {
  localName: "",
  isFirstSync: false,
  remoteClients: [],
  stats: { numClients: 1, hasMobile: false, names: [] },
  getClientFxaDeviceId() {
    return null;
  },
  getClientType() {
    return null;
  },
  getClientName() {
    return null;
  },
};

const engineManager = {
  get() {
    return null;
  },
  getAll() {
    return [];
  },
  getEnabled() {
    return [];
  },
  setDeclined() {},
};

export const Weave = {
  get perDeviceEngineChoices() {
    return false;
  },
  Service: {
    locked: false,
    isLoggedIn: false,
    clientsEngine,
    engineManager,
    scheduler: { autoConnect() {} },
    promiseInitialized: Promise.resolve(),
    async sync() {},
    queueSync() {},
    async configure() {},
    async startOver() {},
    async updateLocalEnginesState() {},
  },
  Status: {
    ready: true,
    checkSetup() {
      return CLIENT_NOT_CONFIGURED;
    },
  },
  Svc,
  Utils,
};
