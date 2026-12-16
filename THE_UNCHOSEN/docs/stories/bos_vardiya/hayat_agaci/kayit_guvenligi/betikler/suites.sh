#!/bin/bash
# suites.sh base|fix  — mevcut Godot ve Python test paketleri, ayrı user:// klasöründe
W=$1; K=${KG_DIR:?KG_DIR: geçici çalışma klasörü (base/ kopyası, reach.json, logs/)}
GD=$K/../godot/Godot_v4.7-stable_linux.x86_64
if [ "$W" = base ]; then P=$K/base; else P=/home/user/new/THE_UNCHOSEN; fi
L=$K/logs/$W; mkdir -p $L $K/tour_$W $K/finale_$W
X=$K/xs_$W; rm -rf $X; mkdir -p $X
export XDG_DATA_HOME=$X/data XDG_CONFIG_HOME=$X/cfg XDG_CACHE_HOME=$X/cache
cd $P
for t in test_logic test_engine_ext test_bos_vardiya; do
  s=$(date +%s.%N); timeout 900 $GD --headless --path . --script res://tools/$t.gd > $L/$t.log 2>&1; rc=$?
  echo "$t rc=$rc $(echo "$(date +%s.%N) - $s" | bc | cut -c1-5)s :: $(grep -E 'checks,' $L/$t.log | tail -1)"
done
if [ "$W" = fix ]; then
  python3 -I -B tools/test_engine_ext.py > $L/test_engine_ext_py.log 2>&1; echo "test_engine_ext.py rc=$? :: $(tail -1 $L/test_engine_ext_py.log)"
  for s in 200_tl son_mektup yanlis_kapi bos_vardiya; do python3 -I -B tools/validate_story.py data/stories/$s.json > $L/validate_$s.log 2>&1; echo "validate $s rc=$? :: $(tail -1 $L/validate_$s.log)"; done
  python3 -I -B tools/bv_check.py --reach $K/reach.json > $L/bv_check.log 2>&1; echo "bv_check rc=$? :: $(grep -c . $L/bv_check.log) satır; $(grep -i 'c13b\|OK' $L/bv_check.log | tail -2 | tr '\n' ' ')"
  python3 -I -B tools/narrative_check.py --map $K/causal_map.md > $L/narrative.log 2>&1; echo "narrative rc=$? :: $(head -1 $L/narrative.log)"
fi
BV_REACH=$K/reach.json timeout 900 xvfb-run -a $GD --path . --rendering-driver opengl3 --script res://tools/bv_fit_check.gd > $L/fit.log 2>&1; echo "fit rc=$? :: $(grep -iE 'overflow|taşma|pages' $L/fit.log | tail -1)"
TOUR_OUT=$K/tour_$W timeout 900 xvfb-run -a $GD --path . --rendering-driver opengl3 --resolution 720x1280 --script res://tools/screenshot_tour.gd > $L/tour.log 2>&1; echo "tour rc=$? :: $(ls $K/tour_$W | wc -l) png"
TOUR_OUT=$K/finale_$W timeout 900 xvfb-run -a $GD --path . --rendering-driver opengl3 --resolution 720x1280 --script res://tools/finale_tour.gd > $L/finale.log 2>&1; echo "finale rc=$? :: $(ls $K/finale_$W | wc -l) png"
