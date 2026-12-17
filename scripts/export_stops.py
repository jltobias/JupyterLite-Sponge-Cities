"""Export the StoryMap's published locations and dates as a UTF-8 CSV."""

import argparse
import csv
from pathlib import Path

from bs4 import BeautifulSoup


ROOT = Path(__file__).resolve().parents[1]


def read_stops():
    html = (ROOT / "storymap" / "index.html").read_text(encoding="utf-8")
    page = BeautifulSoup(html, "html.parser")
    rows = []
    for stop in page.select("article.stop"):
        rows.append({
            "id": stop["id"],
            "city": stop["data-city"],
            "country": stop["data-country"],
            "project": stop.select_one(".story-body h2").get_text(strip=True),
            "year": int(stop["data-year"]),
            "policy_year": int(stop.select_one(".policy-date strong").get_text(strip=True)),
            "study_year": int(stop["data-study-year"]),
            "latitude": float(stop["data-lat"]),
            "longitude": float(stop["data-lon"]),
            "strategy": stop["data-strategy"],
            "milestone": stop["data-milestone"],
            "source_url": stop["data-date-source"],
            "location_note": stop["data-location"],
            "project_status": stop.get("data-project-status", ""),
        })
    if not rows or len({row["id"] for row in rows}) != len(rows):
        raise ValueError("The StoryMap must contain stops with unique identifiers.")
    return rows


def write_csv(destination):
    rows = read_stops()
    destination = Path(destination)
    destination.parent.mkdir(parents=True, exist_ok=True)
    with destination.open("w", newline="", encoding="utf-8") as output:
        writer = csv.DictWriter(output, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    write_csv(parser.parse_args().output)
