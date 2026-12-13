#!/usr/bin/env python3
"""svg_audit_json.py — parse every dumped rendered svg for XML validity."""
import json
import sys
import xml.etree.ElementTree as ET

path = sys.argv[1]
svgs = json.load(open(path, encoding="utf-8"))
bad = 0
for item in svgs:
    try:
        ET.fromstring(item["svg"])
    except ET.ParseError as e:
        bad += 1
        print(f"  {item['where']}: {e}")
print(f"SVG_AUDIT {len(svgs)} rendered / {bad} parse errors")
sys.exit(1 if bad else 0)
