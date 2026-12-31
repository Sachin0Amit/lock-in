#!/usr/bin/env python3
"""census_fphys8_seats.py — quick per-seat census of ch-08.ts (KaTeX $-pairs,
tables, svg, images) to set honest e2e floors for the RUN 26 rider chain."""
import re

SRC = "/home/z/my-project/lock-in/src/data/library/books/chemistry/physical-chemistry/ch-08.ts"
s = open(SRC, encoding="utf-8").read()

# split on the lesson consts
marks = ["export const lessonFphys801", "export const lessonFphys802",
         "export const lessonFphys803", "export const lessonFphys804"]
bounds = [s.find(m) for m in marks] + [len(s)]
names = ["8.1 raoult-ledger", "8.2 elevation-depression", "8.3 osmotic-pressure", "8.4 abnormal-register"]

for i, name in enumerate(names):
    a, b = bounds[i], bounds[i + 1]
    if a < 0:
        print(name, "NOT FOUND"); continue
    seg = s[a:b]
    # count $...$ pairs outside svg strings: crude — count on lines not starting with svg fill
    dollars = seg.count("$") // 2
    tables = len(re.findall(r"<table", seg))
    svgrefs = len(re.findall(r"\bf8[A-D]\(\)|\bg8[A-D]\(\)", seg))
    images = len(re.findall(r"kind: 'image'", seg))
    print(f"{name}: $pairs={dollars} <table>={tables} f8/g8 calls={svgrefs} images={images}")
