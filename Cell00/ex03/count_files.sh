#!/bin/sh
find . ! -name . -prune \( -type d -o -type f \) -exec printf x \; | wc -c
