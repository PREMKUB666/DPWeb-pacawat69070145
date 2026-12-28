#!/bin/sh
if [ "$#" -eq 0 ]; then
    echo 'No arguments supplied'
    exit 0
fi
remaining=3
for item do
    printf "%s\n" "$item"
    remaining=$((remaining - 1))
    [ "$remaining" -gt 0 ] || break
done
