#!/bin/bash
find . -mindepth 1 -maxdepth 1 \( -type f -o -type d \) -printf '.' | wc -c
