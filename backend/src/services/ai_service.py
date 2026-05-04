from __future__ import annotations

from pathlib import Path
from typing import Any
import time

import requests
from requests import Response

from src.config.settings import GEMINI_API_KEY, GEMINI_MODEL, OPENAI_API_KEY, OPENAI_MODEL

PROMPT_PATH = Path(__file__).resolve().parents[1] / "prompts" / "assistant_system_prompt.txt"


def _load_system_prompt() -> str:
    try:
        return PROMPT_PATH.read_text(encoding="utf-8").strip()
    except OSError:
        return (
            "You are a travel search assistant that answers directly, uses saved favorites and memory, "
            "and keeps replies concise and practical."
        )


def _extract_context(message: str) -> tuple[str, str]:
    if "User message:" not in message:
        return "", message

    memory_part, user_part = message.split("User message:", 1)
    if memory_part.startswith("Travel memory:"):
        memory_part = memory_part.split("Travel memory:", 1)[1]
    return memory_part.strip(), user_part.strip()


def _provider_error_message(provider: str, response: Response) -> str:
    try:
        payload = response.json()
    except ValueError:
        payload = {}

    if isinstance(payload, dict):
        error = payload.get("error")
        if isinstance(error, dict):
            message = error.get("message") or error.get("status")
            if message:
                return f"{provider} error: {message}"

        message = payload.get("message") or payload.get("detail")
        if message:
            return f"{provider} error: {message}"

    text = response.text.strip()
    if text:
        return f"{provider} error: {text[:300]}"

    return f"{provider} error: HTTP {response.status_code}"


def _is_transient_gemini_error(message: str) -> bool:
    lowered = message.lower()
    return (
        "high demand" in lowered
        or "rate limit" in lowered
        or "quota" in lowered
        or "temporarily unavailable" in lowered
        or "please try again later" in lowered
    )


def _openai_response(message: str) -> str:
    headers = {
        "Authorization": f"Bearer {OPENAI_API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": OPENAI_MODEL,
        "messages": [
            {"role": "system", "content": _load_system_prompt()},
            {"role": "user", "content": message},
        ],
        "temperature": 0.4,
    }

    response = requests.post(
        "https://api.openai.com/v1/chat/completions",
        headers=headers,
        json=payload,
        timeout=30,
    )
    if not response.ok:
        raise RuntimeError(_provider_error_message("OpenAI", response))
    response.raise_for_status()
    data: dict[str, Any] = response.json()
    return data["choices"][0]["message"]["content"].strip()


def _gemini_response(message: str) -> str:
    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"{GEMINI_MODEL}:generateContent?key={GEMINI_API_KEY}"
    )
    payload = {
        "contents": [
            {
                "parts": [
                    {
                        "text": f"{_load_system_prompt()}\n\nUser message: {message}",
                    }
                ]
            }
        ],
        "generationConfig": {"temperature": 0.4},
    }

    last_error = "Gemini request failed"

    for attempt in range(3):
        response = requests.post(url, json=payload, timeout=30)
        if not response.ok:
            last_error = _provider_error_message("Gemini", response)
            if _is_transient_gemini_error(last_error) and attempt < 2:
                time.sleep(0.5 * (attempt + 1))
                continue
            raise RuntimeError(last_error)

        response.raise_for_status()
        data: dict[str, Any] = response.json()
        candidates = data.get("candidates", [])
        if not candidates:
            last_error = "Gemini returned no response"
            if attempt < 2:
                time.sleep(0.5 * (attempt + 1))
                continue
            raise RuntimeError(last_error)

        parts = candidates[0].get("content", {}).get("parts", [])
        if not parts:
            last_error = "Gemini returned empty parts"
            if attempt < 2:
                time.sleep(0.5 * (attempt + 1))
                continue
            raise RuntimeError(last_error)

        return parts[0].get("text", "").strip()

    raise RuntimeError(last_error)


def generate_response(message: str) -> dict[str, str]:
    if GEMINI_API_KEY:
        try:
            return {"response": _gemini_response(message), "status": "live", "provider": "gemini"}
        except Exception as exc:
            gemini_error = str(exc)

    if OPENAI_API_KEY:
        try:
            return {"response": _openai_response(message), "status": "live", "provider": "openai"}
        except Exception as exc:
            openai_error = str(exc)
            if GEMINI_API_KEY:
                raise RuntimeError(gemini_error if gemini_error else openai_error)
            raise RuntimeError(openai_error)

    if GEMINI_API_KEY:
        raise RuntimeError(gemini_error if gemini_error else "Gemini request failed")

    raise RuntimeError("No AI model key configured")
