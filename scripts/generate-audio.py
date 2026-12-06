#!/usr/bin/env python3
"""Generate Filipino neural TTS mp3s via edge-tts and a static Expo asset map."""

from __future__ import annotations

import argparse
import asyncio
import re
import subprocess
import sys
import tempfile
from pathlib import Path

try:
    import edge_tts
except ImportError:
    print("Install edge-tts first: python3 -m pip install --user edge-tts", file=sys.stderr)
    sys.exit(1)

try:
    import imageio_ffmpeg
except ImportError:
    print(
        "Install blank-pause deps: python3 -m pip install --user imageio-ffmpeg",
        file=sys.stderr,
    )
    sys.exit(1)

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()

ROOT = Path(__file__).resolve().parents[1]
WORDS_DIR = ROOT / "src" / "data" / "words"
SENTENCES_FILE = ROOT / "src" / "data" / "sentences.ts"
AUDIO_WORDS = ROOT / "assets" / "audio" / "words"
AUDIO_SYLLABLES = ROOT / "assets" / "audio" / "syllables"
AUDIO_FEEDBACK = ROOT / "assets" / "audio" / "feedback"
AUDIO_PROMPTS = ROOT / "assets" / "audio" / "prompts"
AUDIO_SENTENCES = ROOT / "assets" / "audio" / "sentences"
AUDIO_INTROS = ROOT / "assets" / "audio" / "intros"
AUDIO_MADALAS = ROOT / "assets" / "audio" / "madalas"
MANIFEST = ROOT / "src" / "audio" / "audioManifest.ts"

VOICE = "fil-PH-BlessicaNeural"
RATE = "-10%"
# Basa-Saurus child voice: mild pitch lift, slower pace (not hyper-cute / rushed).
INTRO_VOICE = "fil-PH-BlessicaNeural"
INTRO_RATE = "-22%"
INTRO_PITCH = "+22Hz"
# Clear gap at the missing word so 4–6 year olds hear the blank.
BLANK_PAUSE_MS = 600

# Full early-reading abakada CV chart + vowels.
VOWELS = ["A", "E", "I", "O", "U"]
CONSONANTS = [
    "B",
    "D",
    "G",
    "H",
    "K",
    "L",
    "M",
    "N",
    "P",
    "R",
    "S",
    "T",
    "W",
    "Y",
]

FEEDBACK = {
    "tama": "Tama!",
    "ang-galing-mo": "Ang galing mo!",
    "mali": "Mali",
    "subukan-natin-ulit": "Subukan natin ulit!",
}

# Instruction / prompt lines spoken in games (must stay Filipino audio).
PROMPTS = {
    "anong-pangalan-nito": "Anong pangalan nito?",
    "ayusin-ang-mga-pantig": "Ayusin ang mga pantig",
    "pakinggan-tapos-piliin": "Pakinggan, tapos piliin",
    "alin-ang-larawan-nito": "Alin ang larawan nito?",
    "basahin-tapos-piliin": "Basahin, tapos piliin",
    "buoin-ang-salita": "Buoin ang salita",
}

# Per-game how-to only (no “Ako si Basa-Saurus” — mascot is already on screen).
INTROS = {
    "intro-syllables": (
        "Sa laro na ito, pakinggan mo ang pantig. "
        "Tapos, piliin ang tamang sagot."
    ),
    "intro-build-word": (
        "Ayusin mo ang mga pantig "
        "para mabuo ang salita ayon sa larawan."
    ),
    "intro-guess-word": (
        "Tingnan ang larawan at piliin "
        "ang tamang salita na tumutukoy sa pangalan ng larawan."
    ),
    "intro-find-picture": (
        "Pakinggan mo ang salita "
        "at piliin ang tamang larawan."
    ),
    "intro-basahin-kard": (
        "Pumili ng kard. Basahin at pakinggan "
        "ang pantig, salita, o madalas na salita."
    ),
    "intro-sentences": (
        "Punan ang patlang sa pangungusap. "
        "Piliin ang tamang salita."
    ),
}

# Madalas na salita — pantukoy + pang-ugnay + early high-frequency words.
# Display slug → TTS speak text.
MADALAS = {
    "ang": "ang",
    "ng": "nang",
    "sa": "sa",
    "mga": "mga",
    "si": "si",
    "ni": "ni",
    "kay": "kay",
    "sina": "sina",
    "nina": "nina",
    "kina": "kina",
    "ay": "ay",
    "at": "at",
    "na": "na",
    "o": "oh",
    "kung": "kung",
    "kapag": "kapag",
    "para": "para",
    "pero": "pero",
    "dahil": "dahil",
    "upang": "upang",
    "may": "may",
    "wala": "wala",
    "ito": "ito",
    "iyan": "iyan",
    "iyon": "iyon",
}


def slugify(value: str) -> str:
    return value.strip().lower().replace(" ", "-")


# Global Abakada vowel map for pantig TTS only (not words/sentences):
#   a→ah, e→eh, i→ee, o→oh, u→ooh
# Bare "u"/"uu"/"oo" become English "you" (/ju/) on fil-PH-BlessicaNeural.
# "ooh" is the single-pantig spelling that keeps Tagalog /u/.
# Avoid acute ó (bó/tó/só/yó) — this voice makes those long/stressed or English-y.
_FILIPINO_VOWEL_SPEAK = {
    "a": "ah",
    "e": "eh",
    "i": "ee",
    "o": "oh",
    "u": "ooh",
}


def speak_text_for_syllable(syllable: str) -> str:
    """TTS-safe text for a preschool Abakada pantig (slug/file name stays unchanged)."""
    syl = syllable.strip().lower()
    if not syl:
        return syl

    # Tagalog G is always hard /g/ (gatas, ginto) — never English soft J (/dʒ/).
    # Spanish-style "gue"/"gui" keeps hard G for neural TTS.
    # ge→gueh, gi→guee (matches eh/ee map); ging→guing, etc.
    if syl.startswith("ge"):
        rest = syl[2:]
        return "gueh" if not rest else f"gue{rest}"
    if syl.startswith("gi"):
        rest = syl[2:]
        return "guee" if not rest else f"gui{rest}"

    # Pantig NU — independent token "nuu" (Tagalog /nu/).
    # Bare "nu"/"nooh"/"noo" drift to English "new" on this voice.
    if syl == "nu":
        return "nuu"

    # Lone Abakada pantig I — "ih" (Tagalog /i/; bare "ee"/"eee" drift English-y).
    if syl == "i":
        return "ih"

    # Any pantig that ends in a/e/i/o/u uses the global vowel map
    # (lone U → "ooh", same single-pantig path as ah/eh/ee/oh).
    last = syl[-1]
    if last in _FILIPINO_VOWEL_SPEAK:
        return f"{syl[:-1]}{_FILIPINO_VOWEL_SPEAK[last]}"
    return syl


def parse_words() -> list[str]:
    words: list[str] = []
    for path in sorted(WORDS_DIR.glob("level*.ts")):
        text = path.read_text(encoding="utf-8")
        words.extend(re.findall(r"word:\s*'([^']+)'", text))
    return sorted(set(words), key=str.lower)


def parse_word_syllables() -> dict[str, list[str]]:
    """Map lowercase word → syllable list from level*.ts entries."""
    mapping: dict[str, list[str]] = {}
    entry_re = re.compile(
        r"word:\s*'([^']+)'[\s\S]*?syllables:\s*\[([^\]]+)\]",
        re.M,
    )
    for path in WORDS_DIR.glob("level*.ts"):
        text = path.read_text(encoding="utf-8")
        for word, block in entry_re.findall(text):
            syls = re.findall(r"'([^']+)'", block)
            if syls:
                mapping[word.strip().lower()] = syls
    return mapping


_word_syllables_cache: dict[str, list[str]] | None = None


def word_syllables_map() -> dict[str, list[str]]:
    global _word_syllables_cache
    if _word_syllables_cache is None:
        _word_syllables_cache = parse_word_syllables()
    return _word_syllables_cache


# Words this voice misreads as English — TTS-safe Tagalog respellings.
_WORD_SPEAK_OVERRIDES = {
    # Duckling /bi.be/ — bare "bibe" drifts to English on BlessicaNeural.
    "bibe": "beebeh",
    # Ice cream /sor.be.tes/ — bare "sorbetes" is read English/French on this voice.
    "sorbetes": "sor-beh-test",
}


def speak_text_for_word(
    word: str,
    syllables: list[str] | None = None,
    *,
    joiner: str = "-",
) -> str:
    """Natural Tagalog word for TTS (same as in a sentence). Pantig rules stay for syllables only."""
    del syllables, joiner  # kept for call-site compatibility; unused
    cleaned = word.strip().lower().replace("-", " ")
    return _WORD_SPEAK_OVERRIDES.get(cleaned, cleaned)


def parse_sentences() -> list[dict[str, str]]:
    """Parse sentence bank entries from sentences.ts."""
    if not SENTENCES_FILE.exists():
        return []

    text = SENTENCES_FILE.read_text(encoding="utf-8")
    pattern = re.compile(
        r"prefix:\s*'([^']*)',\s*"
        r"suffix:\s*'([^']*)',\s*"
        r"correctAnswer:\s*'([^']+)',\s*"
        r"imageKey:\s*'([^']+)'",
        re.S,
    )
    sentences: list[dict[str, str]] = []
    for prefix, suffix, answer, image_key in pattern.findall(text):
        # Read the answer as a normal Tagalog word inside the sentence.
        answer_speak = speak_text_for_word(answer)
        full = f"{prefix}{answer_speak}{suffix}"
        blank_prefix = prefix.rstrip()
        # Keep spoken suffix only when it has real words (skip lone ".").
        blank_suffix = suffix.strip()
        suffix_speak = blank_suffix if re.search(r"[A-Za-zÀ-ÿ]", blank_suffix) else ""
        sentences.append(
            {
                "key": image_key.strip().lower(),
                "full": full,
                "blank_prefix": blank_prefix,
                "blank_suffix": suffix_speak,
            }
        )
    return sentences


def parse_syllables_from_words() -> set[str]:
    syllables: set[str] = set()
    for path in WORDS_DIR.glob("level*.ts"):
        text = path.read_text(encoding="utf-8")
        for block in re.findall(r"syllables:\s*\[([^\]]+)\]", text):
            syllables.update(re.findall(r"'([^']+)'", block))
    return syllables


def abakada_syllable_catalog() -> set[str]:
    catalog = set(VOWELS)
    for consonant in CONSONANTS:
        for vowel in VOWELS:
            catalog.add(f"{consonant}{vowel}")
    return catalog


def all_syllables() -> list[str]:
    """Abakada pantig only (vowels + CV). Word-internal CVC tiles use TTS fallback."""
    return sorted(abakada_syllable_catalog(), key=str.lower)


async def synthesize(
    text: str,
    out_path: Path,
    *,
    force: bool,
    voice: str = VOICE,
    rate: str = RATE,
    pitch: str = "+0Hz",
) -> bool:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.exists() and out_path.stat().st_size > 0 and not force:
        return False
    communicate = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
    await communicate.save(str(out_path))
    return True


async def synthesize_abakada_u(out_path: Path, *, force: bool) -> bool:
    """Lone Abakada pantig U from scratch (same path as A/E/I/O).

    One TTS token only — not trimmed from a longer word. Spelling is "ooh"
    because bare "u"/"uu"/"oo" are read as English "you" on this voice.
    """
    return await synthesize(speak_text_for_syllable("u"), out_path, force=force)


async def synthesize_pantig_nu(out_path: Path, *, force: bool) -> bool:
    """Pantig NU from scratch as one TTS token (not trimmed from a longer word).

    Spelling is \"nuu\" because bare \"nu\"/\"nooh\"/\"noo\" read as English \"new\".
    """
    return await synthesize(speak_text_for_syllable("nu"), out_path, force=force)


async def synthesize_intro(text: str, out_path: Path, *, force: bool) -> bool:
    """Filipino neural TTS pitched up to sound more like a small child (Basa-Saurus)."""
    return await synthesize(
        text,
        out_path,
        force=force,
        voice=INTRO_VOICE,
        rate=INTRO_RATE,
        pitch=INTRO_PITCH,
    )


def _run_ffmpeg(args: list[str]) -> None:
    result = subprocess.run(
        [FFMPEG, "-y", *args],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        raise RuntimeError(result.stderr.strip() or "ffmpeg failed")


async def synthesize_blank_with_pause(
    prefix_text: str,
    suffix_text: str,
    out_path: Path,
    *,
    force: bool,
    pause_ms: int = BLANK_PAUSE_MS,
) -> bool:
    """Build blank audio as: prefix TTS + real silence + optional suffix TTS."""
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.exists() and out_path.stat().st_size > 0 and not force:
        return False

    if not prefix_text.strip():
        raise ValueError("blank prefix text is required")

    pause_sec = max(pause_ms, 1) / 1000.0

    with tempfile.TemporaryDirectory(prefix="basa-blank-") as tmp:
        tmp_dir = Path(tmp)
        prefix_mp3 = tmp_dir / "prefix.mp3"
        await synthesize(prefix_text, prefix_mp3, force=True)

        if suffix_text.strip():
            suffix_mp3 = tmp_dir / "suffix.mp3"
            await synthesize(suffix_text, suffix_mp3, force=True)
            # prefix + silence + suffix
            _run_ffmpeg(
                [
                    "-i",
                    str(prefix_mp3),
                    "-f",
                    "lavfi",
                    "-t",
                    f"{pause_sec:.3f}",
                    "-i",
                    "anullsrc=channel_layout=mono:sample_rate=24000",
                    "-i",
                    str(suffix_mp3),
                    "-filter_complex",
                    "[0:a]aresample=24000[a0];"
                    "[1:a]aresample=24000[a1];"
                    "[2:a]aresample=24000[a2];"
                    "[a0][a1][a2]concat=n=3:v=0:a=1[a]",
                    "-map",
                    "[a]",
                    "-c:a",
                    "libmp3lame",
                    "-b:a",
                    "48k",
                    str(out_path),
                ]
            )
        else:
            # prefix + trailing silence (blank at end of sentence)
            _run_ffmpeg(
                [
                    "-i",
                    str(prefix_mp3),
                    "-f",
                    "lavfi",
                    "-t",
                    f"{pause_sec:.3f}",
                    "-i",
                    "anullsrc=channel_layout=mono:sample_rate=24000",
                    "-filter_complex",
                    "[0:a]aresample=24000[a0];"
                    "[1:a]aresample=24000[a1];"
                    "[a0][a1]concat=n=2:v=0:a=1[a]",
                    "-map",
                    "[a]",
                    "-c:a",
                    "libmp3lame",
                    "-b:a",
                    "48k",
                    str(out_path),
                ]
            )
    return True


def write_manifest(
    word_slugs: list[str],
    syllable_slugs: list[str],
    feedback_slugs: list[str],
    prompt_slugs: list[str],
    sentence_full_slugs: list[str],
    sentence_blank_slugs: list[str],
    intro_slugs: list[str],
    madalas_slugs: list[str],
) -> None:
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    lines = [
        "/* eslint-disable */",
        "// AUTO-GENERATED by scripts/generate-audio.py — do not edit by hand.",
        "",
        "export const wordAudioModules: Record<string, number> = {",
    ]
    for slug in word_slugs:
        lines.append(f"  '{slug}': require('../../assets/audio/words/{slug}.mp3'),")
    lines.append("};")
    lines.append("")
    lines.append("export const syllableAudioModules: Record<string, number> = {")
    for slug in syllable_slugs:
        lines.append(f"  '{slug}': require('../../assets/audio/syllables/{slug}.mp3'),")
    lines.append("};")
    lines.append("")
    lines.append("export const feedbackAudioModules: Record<string, number> = {")
    for slug in feedback_slugs:
        lines.append(f"  '{slug}': require('../../assets/audio/feedback/{slug}.mp3'),")
    lines.append("};")
    lines.append("")
    lines.append("export const promptAudioModules: Record<string, number> = {")
    for slug in prompt_slugs:
        lines.append(f"  '{slug}': require('../../assets/audio/prompts/{slug}.mp3'),")
    lines.append("};")
    lines.append("")
    lines.append("export const introAudioModules: Record<string, number> = {")
    for slug in intro_slugs:
        lines.append(f"  '{slug}': require('../../assets/audio/intros/{slug}.mp3'),")
    lines.append("};")
    lines.append("")
    lines.append("export const madalasAudioModules: Record<string, number> = {")
    for slug in madalas_slugs:
        lines.append(
            f"  '{slug}': require('../../assets/audio/madalas/{slug}.mp3'),"
        )
    lines.append("};")
    lines.append("")
    lines.append("export const sentenceFullAudioModules: Record<string, number> = {")
    for slug in sentence_full_slugs:
        lines.append(
            f"  '{slug}': require('../../assets/audio/sentences/{slug}.mp3'),"
        )
    lines.append("};")
    lines.append("")
    lines.append("export const sentenceBlankAudioModules: Record<string, number> = {")
    for slug in sentence_blank_slugs:
        lines.append(
            f"  '{slug}': require('../../assets/audio/sentences/{slug}-blank.mp3'),"
        )
    lines.append("};")
    lines.append("")
    MANIFEST.write_text("\n".join(lines), encoding="utf-8")


async def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Basa-Saurus Filipino audio assets")
    parser.add_argument("--force", action="store_true", help="Regenerate files even if they exist")
    parser.add_argument(
        "--syllables-only",
        action="store_true",
        help="Only generate/update syllable clips + manifest",
    )
    parser.add_argument(
        "--words-only",
        action="store_true",
        help="Only generate/update word clips + manifest",
    )
    parser.add_argument(
        "--prompts-only",
        action="store_true",
        help="Only generate/update prompt clips + manifest",
    )
    parser.add_argument(
        "--sentences-only",
        action="store_true",
        help="Only generate/update sentence clips + manifest",
    )
    parser.add_argument(
        "--intros-only",
        action="store_true",
        help="Only generate/update Basa-Saurus intro clips + manifest",
    )
    parser.add_argument(
        "--madalas-only",
        action="store_true",
        help="Only generate/update madalas-na-salita clips + manifest",
    )
    args = parser.parse_args()

    words = parse_words()
    syllables = all_syllables()
    sentences = parse_sentences()

    print(f"Voice: {VOICE} @ {RATE}")
    print(f"Intro voice: {INTRO_VOICE} @ {INTRO_RATE} pitch {INTRO_PITCH}")
    print(
        f"Words: {len(words)} | Syllables: {len(syllables)} | "
        f"Feedback: {len(FEEDBACK)} | Prompts: {len(PROMPTS)} | "
        f"Sentences: {len(sentences)} | Intros: {len(INTROS)} | "
        f"Madalas: {len(MADALAS)}"
    )

    word_slugs = [slugify(word) for word in words]
    syllable_slugs = [slugify(syllable) for syllable in syllables]
    madalas_slugs = list(MADALAS.keys())
    feedback_slugs = list(FEEDBACK.keys())
    prompt_slugs = list(PROMPTS.keys())
    sentence_slugs = [item["key"] for item in sentences]
    intro_slugs = list(INTROS.keys())

    only_syllables = args.syllables_only
    only_words = args.words_only
    only_prompts = args.prompts_only
    only_sentences = args.sentences_only
    only_intros = args.intros_only
    only_madalas = args.madalas_only
    only_any = (
        only_syllables
        or only_words
        or only_prompts
        or only_sentences
        or only_intros
        or only_madalas
    )

    if only_words or not only_any:
        for word in words:
            slug = slugify(word)
            out = AUDIO_WORDS / f"{slug}.mp3"
            speak = speak_text_for_word(word)
            created = await synthesize(speak, out, force=args.force)
            note = f" → {speak}" if speak != slug else ""
            print(f"  word  {slug}{note}{' (new)' if created else ' (skip)'}")

    if only_syllables or not only_any:
        for syllable in syllables:
            slug = slugify(syllable)
            out = AUDIO_SYLLABLES / f"{slug}.mp3"
            if slug == "u":
                created = await synthesize_abakada_u(out, force=args.force)
                print(
                    f"  syl   u → ooh (Tagalog /u/, single pantig)"
                    f"{' (new)' if created else ' (skip)'}"
                )
                continue
            if slug == "nu":
                created = await synthesize_pantig_nu(out, force=args.force)
                print(
                    f"  syl   nu → nuu (Tagalog /nu/, single pantig)"
                    f"{' (new)' if created else ' (skip)'}"
                )
                continue
            speak = speak_text_for_syllable(syllable)
            created = await synthesize(speak, out, force=args.force)
            note = f" → {speak}" if speak != slug else ""
            print(f"  syl   {slug}{note}{' (new)' if created else ' (skip)'}")

    if not only_any:
        for slug, text in FEEDBACK.items():
            out = AUDIO_FEEDBACK / f"{slug}.mp3"
            created = await synthesize(text, out, force=args.force)
            print(f"  fb    {slug}{' (new)' if created else ' (skip)'}")

    if only_prompts or not only_any:
        for slug, text in PROMPTS.items():
            out = AUDIO_PROMPTS / f"{slug}.mp3"
            created = await synthesize(text, out, force=args.force)
            print(f"  prompt {slug}{' (new)' if created else ' (skip)'}")

    if only_sentences or not only_any:
        for item in sentences:
            key = item["key"]
            full_out = AUDIO_SENTENCES / f"{key}.mp3"
            blank_out = AUDIO_SENTENCES / f"{key}-blank.mp3"
            created_full = await synthesize(item["full"], full_out, force=args.force)
            print(f"  sent  {key}{' (new)' if created_full else ' (skip)'}")
            created_blank = await synthesize_blank_with_pause(
                item["blank_prefix"],
                item["blank_suffix"],
                blank_out,
                force=args.force,
            )
            print(f"  blank {key}{' (new)' if created_blank else ' (skip)'}")

    if only_intros or not only_any:
        for slug, text in INTROS.items():
            out = AUDIO_INTROS / f"{slug}.mp3"
            created = await synthesize_intro(text, out, force=args.force)
            print(f"  intro {slug}{' (new)' if created else ' (skip)'}")

    if only_madalas or not only_any:
        AUDIO_MADALAS.mkdir(parents=True, exist_ok=True)
        for slug, speak in MADALAS.items():
            out = AUDIO_MADALAS / f"{slug}.mp3"
            created = await synthesize(speak, out, force=args.force)
            note = f" → {speak}" if speak != slug else ""
            print(f"  madalas {slug}{note}{' (new)' if created else ' (skip)'}")

    # Manifest tracks current data sets only (do not re-include deleted orphans).
    existing_words = sorted(set(word_slugs))
    existing_syllables = sorted(set(syllable_slugs))
    existing_feedback = sorted(set(feedback_slugs))
    existing_prompts = sorted(set(prompt_slugs))
    existing_sentence_full = sorted(set(sentence_slugs))
    existing_sentence_blank = sorted(set(sentence_slugs))
    existing_intros = sorted(set(intro_slugs))
    existing_madalas = sorted(madalas_slugs)
    write_manifest(
        existing_words,
        existing_syllables,
        existing_feedback,
        existing_prompts,
        existing_sentence_full,
        existing_sentence_blank,
        existing_intros,
        existing_madalas,
    )
    print(f"Wrote manifest: {MANIFEST.relative_to(ROOT)}")
    print("Done.")


if __name__ == "__main__":
    asyncio.run(main())
