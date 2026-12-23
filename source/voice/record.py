"""Records every line in voice/lines.json with the Kokoro voices Bella (English) and Dora (Portuguese).
Clips already made are skipped, so it is safe to run again after adding lines.
Usage: python3 voice/record.py <kokoro-v1.0.onnx> <voices-v1.0.bin> <audio dir>
Model files: https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)."""
import json, os, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro

model, voices, outdir = sys.argv[1:4]
VOICE = {'en': ('af_bella', 'en-us'), 'pt': ('pf_dora', 'pt-br'), 'enm': ('am_michael', 'en-us'), 'ptm': ('pm_alex', 'pt-br')}
SPEED = 0.92  # a little slower than normal, for a toddler
os.makedirs(outdir, exist_ok=True)
clips = json.load(open(os.path.join(os.path.dirname(__file__), 'lines.json')))
todo = [c for c in clips if not os.path.exists(os.path.join(outdir, c['file']))]
print(len(clips), 'lines,', len(todo), 'to record', flush=True)
k = Kokoro(model, voices)
tmp = tempfile.mkdtemp()
# "Mari" is said like the start of Mariana (MAH-ree), not "Mary"/"marry" and not "ma-REE".
NAME_FIX = {'en-us': [('mˈæɹi', 'mˈɑːɾi')], 'pt-br': [('maɾˈi', 'mˈaɾi')]}
def phonemes(text, lang):
    ph = k.tokenizer.phonemize(text, lang)
    for a, b in NAME_FIX[lang]: ph = ph.replace(a, b)
    return ph
for i, c in enumerate(todo):
    voice, lang = VOICE[c['lang']]
    audio, sr = k.create(phonemes(c['text'], lang), voice=voice, speed=SPEED, lang=lang, is_phonemes=True)
    wav = os.path.join(tmp, 'x.wav')
    sf.write(wav, audio, sr)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12',
                    '-ac', '1', '-ar', '24000', '-codec:a', 'libmp3lame', '-b:a', '40k', os.path.join(outdir, c['file'])], check=True)
    if i % 50 == 0: print(i, c['text'], flush=True)
print('done', flush=True)
