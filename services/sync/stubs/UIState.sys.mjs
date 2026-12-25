/* ABrowser: inert stand-in for a Firefox Sync module.  Sync is compiled out
 * (MOZ_SERVICES_SYNC unset); this keeps callers working while reporting a
 * browser where Sync was never set up.  No network, account or storage code. */

const ON_UPDATE = "sync-ui-state:update";
const STATUS_NOT_CONFIGURED = "not_configured";
const STATUS_LOGIN_FAILED = "login_failed";
const STATUS_NOT_VERIFIED = "not_verified";
const STATUS_SIGNED_IN = "signed_in";

const STATE = Object.freeze({
  status: STATUS_NOT_CONFIGURED,
  syncEnabled: false,
  syncing: false,
});

export var UIState = {
  ON_UPDATE,
  STATUS_NOT_CONFIGURED,
  STATUS_LOGIN_FAILED,
  STATUS_NOT_VERIFIED,
  STATUS_SIGNED_IN,
  isReady() {
    return true;
  },
  get() {
    return STATE;
  },
  refresh() {
    return Promise.resolve(STATE);
  },
  reset() {},
};
