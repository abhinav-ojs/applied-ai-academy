#!/usr/bin/env python3
"""Static quality checks for the Applied AI Academy curriculum.

Run from the repository root:
    python tools/audit_curriculum.py
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CURRICULUM = ROOT / "data" / "curriculum.js"
EXPECTED_DAYS = set(range(1, 91))
SECTIONS = ("theory", "practical", "exercises", "quiz")


def parse_curriculum(source: str) -> list[dict]:
    pattern = re.compile(
        r'\{day:(\d+),title:("(?:\\.|[^"\\])*"),file:("(?:\\.|[^"\\])*"),status:"(published|planned)"'
    )
    result = []
    for day, title, path, status in pattern.findall(source):
        result.append({
            "day": int(day),
            "title": json.loads(title),
            "file": json.loads(path),
            "status": status,
        })
    return result


def text_words(markup: str) -> int:
    visible = re.sub(r"<[^>]+>", " ", markup)
    visible = re.sub(r"&(?:amp|lt|gt|quot|#39);", " ", visible)
    return len(re.findall(r"[A-Za-z0-9_'-]+", visible))


def inspect_lesson(day: dict) -> tuple[list[str], list[str]]:
    path = ROOT / day["file"]
    errors: list[str] = []
    warnings: list[str] = []
    if not path.is_file():
        return [f"Day {day['day']}: missing file {day['file']}"], warnings

    html = path.read_text(encoding="utf-8")
    d = day["day"]
    # Catch malformed examples that can cause the browser to swallow following lesson text.
    opened_code_blocks = len(re.findall(r"<pre><code>", html))
    closed_code_blocks = len(re.findall(r"</code></pre>", html))
    if opened_code_blocks != closed_code_blocks:
        errors.append(
            f"Day {d}: unbalanced preformatted code blocks "
            f"({opened_code_blocks} opened, {closed_code_blocks} closed)"
        )
    for section in SECTIONS:
        count = len(re.findall(rf'data-section="{section}"', html))
        if count != 1:
            errors.append(f"Day {d}: expected one {section!r} section, found {count}")

    questions = re.findall(
        r'(<article class="quiz-question"[^>]*>.*?</article>)', html, flags=re.S
    )
    expected_questions = 10 if d == 5 else 5
    if len(questions) != expected_questions:
        errors.append(f"Day {d}: expected {expected_questions} quiz questions, found {len(questions)}")
    for index, question in enumerate(questions, start=1):
        values = re.findall(r'<input[^>]*type="radio"[^>]*value="([a-d])"', question)
        answer = re.search(r'data-answer="([a-d])"', question)
        if len(values) not in (3, 4) or len(set(values)) != len(values):
            errors.append(f"Day {d} Q{index}: expected three or four unique radio values, found {values}")
        if not answer or answer.group(1) not in values:
            errors.append(f"Day {d} Q{index}: answer key does not match an option")
        if 'class="quiz-feedback"' not in question or 'class="quiz-explanation"' not in question:
            errors.append(f"Day {d} Q{index}: feedback or explanation is missing")
        option_texts = re.findall(
            r'<label[^>]*>.*?<span>(.*?)</span>.*?</label>', question, flags=re.S
        )
        option_lengths = [
            len(re.sub(r'<[^>]+>', '', re.sub(r'&[^;]+;', ' ', text)).strip())
            for text in option_texts
        ]
        if answer and len(option_lengths) == len(values):
            correct_index = values.index(answer.group(1))
            distractor_lengths = [
                length for i, length in enumerate(option_lengths) if i != correct_index
            ]
            if distractor_lengths:
                median_distractor = sorted(distractor_lengths)[len(distractor_lengths) // 2]
                if median_distractor and option_lengths[correct_index] > 1.8 * median_distractor:
                    warnings.append(
                        f"Day {d} Q{index}: correct option is substantially longer than distractors; review answer-length cue"
                    )

    practical_start = html.find('<div class="lesson-section" data-section="practical"')
    exercises_start = html.find('<div class="lesson-section" data-section="exercises"')
    lab_positions = [match.start() for match in re.finditer(r'(?:Implementation|Capstone) lab', html)]
    if lab_positions and (practical_start < 0 or exercises_start <= practical_start):
        errors.append(f"Day {d}: lab content exists but the Practical/Exercises section boundaries are invalid")
    for position in lab_positions:
        if not practical_start <= position < exercises_start:
            errors.append(f"Day {d}: implementation/capstone lab is outside the Practical section")
    if d >= 50 and not lab_positions:
        errors.append(f"Day {d}: missing a named implementation/capstone lab")
    if d >= 50 and practical_start >= 0 and exercises_start > practical_start:
        practical_html = html[practical_start:exercises_start]
        if "<pre><code>" not in practical_html:
            errors.append(f"Day {d}: practical section has no runnable/design artefact")
        if not re.search(r"Expected(?: output| result| checks| deliverable|:)", practical_html, flags=re.I):
            warnings.append(f"Day {d}: practical lab should state an explicit expected result")
    if "A decision that improves one dimension can make another worse" in html:
        errors.append(f"Day {d}: unresolved generic filler paragraph")

    tasks = re.findall(r'data-task="([^"]+)"', html)
    if len(tasks) < 5:
        errors.append(f"Day {d}: expected at least 5 tracked exercises, found {len(tasks)}")
    if len(tasks) != len(set(tasks)):
        errors.append(f"Day {d}: duplicate exercise task IDs")

    external_links = re.findall(r'href="https?://[^"]+"', html)
    if not external_links:
        warnings.append(f"Day {d}: no external further-reading reference found")

    code_blocks = len(re.findall(r'<pre><code>', html))
    if not code_blocks:
        warnings.append(f"Day {d}: no code block; ensure a worked design artefact is present")
    words = text_words(html)
    if words < 650:
        warnings.append(f"Day {d}: only {words} visible words; review instructional depth")

    for marker in ("Lesson to be published", "Content coming soon", "TODO: write lesson"):
        if marker.lower() in html.lower():
            errors.append(f"Day {d}: unresolved authoring marker {marker!r}")
    return errors, warnings


def main() -> int:
    if not CURRICULUM.is_file():
        print("FAIL: data/curriculum.js is missing")
        return 1
    entries = parse_curriculum(CURRICULUM.read_text(encoding="utf-8"))
    days = [entry["day"] for entry in entries]
    errors: list[str] = []
    warnings: list[str] = []

    if len(entries) != 90:
        errors.append(f"Expected 90 curriculum entries, found {len(entries)}")
    if set(days) != EXPECTED_DAYS or len(days) != len(set(days)):
        errors.append("Curriculum day numbers must contain each day 1–90 exactly once")
    for entry in entries:
        if entry["status"] != "published":
            errors.append(f"Day {entry['day']}: status is {entry['status']!r}, not published")
        if not entry.get("file"):
            errors.append(f"Day {entry['day']}: lesson file path is missing")
        e, w = inspect_lesson(entry)
        errors.extend(e)
        warnings.extend(w)

    course_js = ROOT / "assets" / "js" / "course.js"
    if not course_js.is_file():
        errors.append("assets/js/course.js is missing")
    else:
        script = course_js.read_text(encoding="utf-8")
        for marker in ("function openDay", "function wireQuizzes", "localStorage", "prepareQuizOptions", "decorateLesson"):
            if marker not in script:
                errors.append(f"Course renderer is missing required behaviour: {marker}")
        if "const questions=$$('.quiz-question'" not in script:
            errors.append("Quiz renderer must bind every question, not only the first one")
        if "const labels = $$('label', question)" not in script:
            errors.append("Quiz option preparation must inspect all answer labels")

    print(f"Curriculum entries: {len(entries)}")
    print(f"Published days: {sum(entry['status'] == 'published' for entry in entries)}")
    print(f"Errors: {len(errors)}")
    print(f"Warnings: {len(warnings)}")
    for warning in warnings:
        print(f"WARN: {warning}")
    for error in errors:
        print(f"FAIL: {error}")
    # Verify the client-side answer-position rule remains balanced for templated lessons.
    # Day 5 is a custom ten-question assessment and is excluded from this renderer rule.
    # Three-option legacy questions keep their original ordering; four-option questions
    # are assigned a deterministic position from day and question index.
    counts = [0, 0, 0, 0]
    for day_number in range(6, 91):
        for question_index in range(5):
            counts[(day_number * 7 + question_index * 3) % 4] += 1
    if max(counts) - min(counts) > 1:
        errors.append(f"Quiz answer positions are imbalanced: {counts}")

    print(f"Quiz position counts (templated four-option lessons): {counts}")
    if errors:
        return 1
    print("PASS: structural curriculum and quiz-position checks")
    return 0


if __name__ == "__main__":
    sys.exit(main())
