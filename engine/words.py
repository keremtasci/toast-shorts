# Word timings for <short>/audio/voice.mp3 with faster-whisper (local, free), text taken from <short>/script.txt.
# Writes <short>/words.js. Usage: python engine/words.py shorts/02-born-a-goldfish
# Needs: pip install faster-whisper (the first run downloads the base.en model, about 150 MB).
import sys, json, re, subprocess, pathlib
import numpy as np
from faster_whisper import WhisperModel

short = pathlib.Path(sys.argv[1])
script = re.sub(r"\[[^\]]*\]\s*", "", (short / "script.txt").read_text(encoding="utf-8")).split()
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(short / "audio/voice.mp3"), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
segs, _ = WhisperModel("base.en", device="cpu", compute_type="int8").transcribe(np.frombuffer(pcm, np.float32), language="en", word_timestamps=True, initial_prompt=" ".join(script))
heard = [w for s in segs for w in s.words]

# Match heard words to the script in order, so captions show the script's spelling and punctuation.
key = lambda s: re.sub(r"[^\w']", "", s).lower()
words, j = [], 0
for w in script:
    k = next((i for i in range(j, min(j + 4, len(heard))) if key(heard[i].word) == key(w)), None)
    if k is not None:
        words.append([round(heard[k].start, 2), round(heard[k].end, 2), w]); j = k + 1
    else:  # not heard: squeeze it in right after the previous word
        a = words[-1][1] if words else 0
        words.append([a, a + .15, w])
(short / "words.js").write_text("// Word timings from faster-whisper (engine/words.py), text from script.txt.\nconst WORDS = " + json.dumps(words) + ";\n", encoding="utf-8")
print(len(words), "words, last ends at", words[-1][1])
