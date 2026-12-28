#!/bin/sh
if [ "$#" -eq 0 ]; then
    echo 'No arguments supplied'
    exit 0
fi
for item do
    mkdir "ex${item}"
done
