from __future__ import annotations

from langdetect import DetectorFactory, detect, LangDetectException

DetectorFactory.seed = 0


SUPPORTED = {
    "en": "English",
    "te": "Telugu",
    "hi": "Hindi",
    "fr": "French",
    "es": "Spanish",
    "ja": "Japanese",
}


def detect_lang(text: str) -> str:
    try:
        code = detect(text or "")
    except LangDetectException:
        return "en"
    if code in SUPPORTED:
        return code
    # langdetect sometimes returns 'pt', 'it', etc — default to English
    return "en"

