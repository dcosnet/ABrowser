/* ABrowser: inert stand-in for a Firefox Sync module.  Sync is compiled out
 * (MOZ_SERVICES_SYNC unset); this keeps callers working while reporting a
 * browser where Sync was never set up.  No network, account or storage code. */

// FxA telemetry loads this only so its observers exist; there are none.
export {};
