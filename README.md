# ABrowser

ABrowser is Firefox, stripped down and made quiet. It is the web browser of
OscillateOS, and it builds from this tree on any Linux system.

It is built from Mozilla's released Firefox source with the changes below,
each kept as its own commit so every one can be read, reverted or carried
to the next release.

## What it leaves out

- **No telemetry or data reporting.** The health report, Normandy and the
  crash reporter are compiled out, so the data submission code is not built.
  Telemetry is off and locked.
- **No Wi-Fi scanning.** The scanner is not built (`--disable-necko-wifi`).
  Network location is switched off.
- **No accounts and no Sync.** Sync is compiled out; small stand-in modules
  answer the parts of the browser that still ask for it, and always report
  "not configured".
- **No connections of its own.** A fresh profile makes no DNS lookups and no
  connections until you open a page. That rules out Remote Settings, push,
  add-on update checks, plugin downloads, Safe Browsing list downloads,
  captive portal and connectivity checks, studies and messaging.
- **No search engine.** None is built in, so words typed in the address bar
  are never sent to a search service. You can add one yourself.
- **Nothing else extra.** Pocket, sponsored content, AI features and the
  updater are gone too. The browser starts on a blank page.

Remote Settings being off means the blocklists and certificate data come from
the copies built into the release, and they stay at release-day state.
Certificates of the sites you visit are still checked over OCSP.

## Releases

ABrowser does not follow Firefox's release schedule and gets none of its
update pushes; it has no updater. For now each build is brought up to a new
Firefox release by hand, so it can trail the newest Firefox.

## Branches

- `upstream`: the Firefox source tarball exactly as Mozilla released it, one
  commit per release. The commit message gives the tarball's sha256 and the
  signing key.
- `main`: ABrowser. It is `upstream` plus one commit per change:
  - build fixes from Gentoo's, Alpine's and Fedora's firefox packages (musl,
    newer compilers, system libraries), each naming where it came from;
  - the ABrowser changes: configure defaults, the Sync stand-ins, branding,
    the About window, no built-in search engines;
  - `abrowser/`: the build configuration, locked preferences
    (`abrowser.cfg`), enterprise policies (`policies.json`), the launcher and
    the desktop entry.

To see every change made to Firefox:

    git log --stat upstream..main
    git diff upstream main

## Building

    cp abrowser/mozconfig .mozconfig
    ./mach build
    ./mach install        # DESTDIR=... for a staged install

Then install the files from `abrowser/`:

    abrowser/abrowser.cfg      -> /usr/lib/abrowser/abrowser.cfg
    abrowser/autoconfig.js     -> /usr/lib/abrowser/defaults/pref/autoconfig.js
    abrowser/policies.json     -> /usr/lib/abrowser/distribution/policies.json
    abrowser/abrowser.sh       -> /usr/bin/abrowser
    abrowser/desktop/abrowser.desktop -> /usr/share/applications/

On OscillateOS the `abrowser` spell does all of this.

## Name and licence

ABrowser keeps Mozilla's name wherever text is about Mozilla, Firefox or
their services. Only the browser's own name changes. ABrowser is not made
or endorsed by Mozilla. Firefox and Mozilla are trademarks of the Mozilla
Foundation.

The source is under the Mozilla Public License 2.0 (see `LICENSE`), like
Firefox. Patches taken from other distributions keep their own terms.

Author: Jeremy Anderson, dcos.net
