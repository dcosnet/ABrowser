/* ABrowser: inert stand-in for a Firefox Sync module.  Sync is compiled out
 * (MOZ_SERVICES_SYNC unset); this keeps callers working while reporting a
 * browser where Sync was never set up.  No network, account or storage code. */

class _WeaveService {
  ready = true;
  get Weave() {
    return ChromeUtils.importESModule("resource://services-sync/main.sys.mjs")
      .Weave;
  }
  ensureLoaded() {}
  whenLoaded() {
    return Promise.resolve();
  }
  init() {}
  get enabled() {
    return false;
  }
}

export const WeaveService = new _WeaveService();
