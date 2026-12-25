#!/bin/sh
# ABrowser: one flat, local profile in ~/.abrowser - no profiles.ini lookup,
# no profile picker.  An explicit -profile/-P on the command line still wins.
for a in "$@"; do
  case "$a" in
    -profile|--profile|-P|--P|-ProfileManager|--ProfileManager|-CreateProfile|--CreateProfile)
      exec /usr/lib/abrowser/abrowser "$@" ;;
  esac
done
[ -d "$HOME/.abrowser" ] || { mkdir -p "$HOME/.abrowser" && chmod 700 "$HOME/.abrowser"; }
exec /usr/lib/abrowser/abrowser -profile "$HOME/.abrowser" "$@"
