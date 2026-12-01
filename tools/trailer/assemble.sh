#!/bin/bash
# Builds the trailer from the press-kit screenshots: one encoded file per scene (same size, rate
# and settings), joined with the concat demuxer, then an original synthesized pad for sound.
# Usage (from the repo root): tools/trailer/assemble.sh [workDir]
set -euo pipefail
P=docs/press/screenshots; W=${1:-dist/trailer}; C=$W/cards; S=$W/scenes
mkdir -p "$S"
node tools/trailer/cards.cjs "$C"
ENC="-c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -r 30"
# scene <name> <image> <caption|-> <seconds> <in|out|left|right>
scene() {
  local name=$1 img=$2 cap=$3 d=$4 dir=$5 n=$(( $4 * 30 )) zp
  case $dir in
    in)    zp="zoompan=z='1+0.10*on/$n':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'" ;;
    out)   zp="zoompan=z='1.10-0.10*on/$n':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'" ;;
    left)  zp="zoompan=z='1.10':x='(iw-iw/zoom)*(1-on/$n)':y='ih/2-(ih/zoom/2)'" ;;
    right) zp="zoompan=z='1.10':x='(iw-iw/zoom)*on/$n':y='ih/2-(ih/zoom/2)'" ;;
  esac
  local base="[0]scale=2560:1440,$zp:d=$n:s=1280x720:fps=30,setsar=1,format=yuv420p[v]" out="$S/$name.tmp.mp4"
  local fades="fade=t=in:st=0:d=0.5,fade=t=out:st=$(echo "$d-0.5" | bc):d=0.5"
  if [ "$cap" = "-" ]; then
    ffmpeg -loglevel error -y -i "$img" -filter_complex "$base;[v]$fades[o]" -map "[o]" $ENC -t "$d" "$out"
  else
    ffmpeg -loglevel error -y -i "$img" -i "$cap" -filter_complex "$base;[1]format=rgba,loop=-1:1,trim=duration=$d,setpts=N/30/TB,fade=t=in:st=0.5:d=0.7:alpha=1[c];[v][c]overlay=format=auto,format=yuv420p,$fades[o]" -map "[o]" $ENC -t "$d" "$out"
  fi
  mv "$out" "$S/$name.mp4"
}
ffmpeg -loglevel error -y -i $P/wayfarers-camp.jpg -i $C/title.png -filter_complex "[0]scale=2560:1440,zoompan=z='1.06+0.04*on/150':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=150:s=1280x720:fps=30,boxblur=6:2,setsar=1[b];[1]format=rgba,loop=-1:1,trim=duration=5,setpts=N/30/TB,fade=t=in:st=0.6:d=1.2:alpha=1[c];[b][c]overlay,format=yuv420p,fade=t=in:st=0:d=1,fade=t=out:st=4.5:d=0.5[o]" -map "[o]" $ENC -t 5 $S/00-title.tmp.mp4 && mv $S/00-title.tmp.mp4 $S/00-title.mp4
scene 01 $P/wayfarers-camp.jpg           $C/cap-intro.png     5 in
scene 02 $P/the-stillwood.jpg            $C/cap-stillwood.png 5 right
scene 03 $P/harrowford-amber-downs.jpg   $C/cap-zones.png     5 in
scene 04 $P/frostmere-vale.jpg           -                    3 left
scene 05 $P/emberwaste-cinder-pools.jpg  $C/cap-ring.png      5 in
scene 06 $P/gloamwood.jpg                -                    3 right
scene 07 $P/starfall-reach.jpg           -                    4 in
scene 08 $P/the-cinderforge.jpg          $C/cap-dungeons.png  5 in
scene 09 $P/the-molten-crown-raid.jpg    $C/cap-raids.png     5 out
scene 10 $P/achievements.jpg             $C/cap-systems.png   5 right
scene 11 $P/map-and-quests.jpg           $C/cap-host.png      5 in
ffmpeg -loglevel error -y -framerate 30 -i $C/end.png -vf "format=yuv420p,loop=-1:1,trim=duration=6,setpts=N/30/TB,fade=t=in:st=0:d=0.8" $ENC $S/99-end.tmp.mp4 && mv $S/99-end.tmp.mp4 $S/99-end.mp4
ls $S/*.mp4 | grep -v tmp | sort | sed "s|^|file '$PWD/|; s|$|'|" > $S/list.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $S/list.txt -c copy $W/video.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $W/video.mp4)
# An original, quiet pad: an A-minor chord drifting to F and C, slowly swelling.
ffmpeg -loglevel error -y -f lavfi -i "aevalsrc='0.10*sin(2*PI*110*t)+0.07*sin(2*PI*164.81*t)+0.06*sin(2*PI*220*t)+0.05*sin(2*PI*261.63*t)*(0.5+0.5*sin(2*PI*t/16))+0.05*sin(2*PI*174.61*t)*(0.5-0.5*sin(2*PI*t/16))+0.04*sin(2*PI*329.63*t)*(0.5+0.5*sin(2*PI*t/11))':s=44100:d=$D" -af "lowpass=f=1200,aecho=0.8:0.7:300|700:0.35|0.25,volume=1.6,afade=t=in:st=0:d=3,afade=t=out:st=$(echo "$D-4" | bc):d=4" -c:a aac -b:a 160k $W/pad.m4a
ffmpeg -loglevel error -y -i $W/video.mp4 -i $W/pad.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest -movflags +faststart $W/trailer.tmp.mp4
mv $W/trailer.tmp.mp4 docs/press/wayhallow-trailer.mp4
cp $C/wordmark.png docs/press/wayhallow-wordmark.png
ffprobe -v error -show_entries format=duration,size -of csv=p=0 docs/press/wayhallow-trailer.mp4
