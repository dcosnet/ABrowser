/* ABrowser: inert stand-in for a Firefox Sync module.  Sync is compiled out
 * (MOZ_SERVICES_SYNC unset); this keeps callers working while reporting a
 * browser where Sync was never set up.  No network, account or storage code. */

const TOPIC_TABS_CHANGED = "services.sync.tabs.changed";

export var SyncedTabs = {
  TOPIC_TABS_CHANGED,
  get isConfiguredToSyncTabs() {
    return false;
  },
  get hasSyncedThisSession() {
    return false;
  },
  async getTabClients() {
    return [];
  },
  async syncTabs() {
    return false;
  },
  createRecentTabsList() {
    return [];
  },
  sortTabClientsByLastUsed(clients) {
    return clients;
  },
  recordSyncedTabsTelemetry() {},
  async getRecentTabs() {
    return [];
  },
};

export var SyncedTabsManagement = {
  async enqueueTabToClose() {},
  async removePendingTabToClose() {},
};
