#!/usr/bin/env bash
# The VM has no system Chrome libraries. This points Chrome at the local sysroot prepared by
# ../scripts-fetch-chrome-libs.py (LD_LIBRARY_PATH) and at the fontconfig file inside it, then runs the command.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
SYS="$ROOT/sysroot/root"
export LD_LIBRARY_PATH="$(find "$SYS" -name '*.so*' -printf '%h\n' | sort -u | tr '\n' ':' )${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
export FONTCONFIG_FILE="$ROOT/sysroot/fonts.conf"
exec "$@"
