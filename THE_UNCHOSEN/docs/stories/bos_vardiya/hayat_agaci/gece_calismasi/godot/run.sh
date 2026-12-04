#!/bin/bash
# run.sh NAME [ENV=VAL...]   (user:// = $G/xdg; SEEDFILE=path copies a save in first)
G=${GECE_DIR:?GECE_DIR: geçici çalışma klasörü}; P=$G/probe; GD=${GODOT_BIN:?GODOT_BIN: Godot 4.7 çalıştırılabilir dosyası}
name=$1; shift
U="$G/xdg/godot/app_userdata/THE UNCHOSEN"
if [ -z "$KEEP" ]; then rm -rf $G/xdg; mkdir -p "$U"; fi
[ -n "$SEEDFILE" ] && cp "$SEEDFILE" "$U/save.json"
cd /home/user/new/THE_UNCHOSEN
env XDG_DATA_HOME=$G/xdg XDG_CONFIG_HOME=$G/xdgc XDG_CACHE_HOME=$G/xdgcache "$@" OUT=$P/out/$name.json timeout 900 $GD --headless ${FIXED:+--fixed-fps 60} --path . --script $P/engine_probe.gd > $P/out/$name.log 2>&1
rc=$?; echo "$name rc=$rc"; grep "SCRIPT ERROR\|^ERROR" $P/out/$name.log | grep -v "resources still in use" | head -5
