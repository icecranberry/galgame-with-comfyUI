"""Windows x64. Build from the original, signed Desktop setup and unmodified weights."""
import argparse
import hashlib
import json
from pathlib import Path
import os
import re
import shutil
import subprocess
import zipfile

HERE = Path(__file__).resolve().parent
EDITIONS = {
    'zh-CN': ('中文版', '邻舍绘图环境安装.exe', '安装资源', 'NOTICE.txt', '使用说明与声明.txt'),
    'en': ('International', 'Linshe Anima Setup.exe', 'Resources', 'NOTICE.en.txt', 'NOTICE.txt'),
}
SETUP = 'Comfy Desktop Setup 1.3.0 x64.exe'
BASE = 'Linshe-ComfyDesktop-1.3.0-Anima-x64-r6-'
FILES = {
    SETUP: '19e8cd8edd1405ca0efd7ecc87bdc9423933cba627481356ea302dcaa8707cea',
    'diffusion_models/anima-base-v1.0-int8convrot.safetensors': '1ee1da031d651cea747716afccedd45b1c51317330a3e2393da08f013174fd69',
    'diffusion_models/anima_turboV11.safetensors': 'fba11953276b57edf59d1dc4f1857ac05aa079c56f982b4d7c20298d57d3f7eb',
    'text_encoders/anima_baseV10_txt.safetensors': 'cd2a512003e2f9f3cd3c32a9c3573f820bb28c940f73c57b1ddaa983d9223eba',
    'vae/qwen_image_vae.safetensors': 'a70580f0213e67967ee9c95f05bb400e8fb08307e017a924bf3441223e023d1f',
    'Anima-LICENSE.md': '761ed5af40f4be63701fdd6a52336c23778961a4fb4e3cd20e4259a501e4e7f8',
    'LICENSE': '0cea5d109b4d245ea1110c205df0f825a1088c9e45e257514c1661c7c14f7bc3',
}

def archive_name(key, lang):
    _, _, resources, _, notice = EDITIONS[lang]
    if key == 'NOTICE.txt':
        return 'Licenses/' + notice
    if key in ('LICENSE', 'Anima-LICENSE.md'):
        return 'Licenses/' + ('Comfy-Desktop-LICENSE.txt' if key == 'LICENSE' else key)
    return resources + '/' + key


def package(path, inputs, hashes, lang):
    # Standard ZIP64. All entries are named explicitly; never add a user's model tree.
    with path.open('xb') as dest:
        with zipfile.ZipFile(dest, 'w', zipfile.ZIP_DEFLATED, compresslevel=1) as z:
            for name, file in inputs.items():
                print('Packing', name, flush=True)
                info = zipfile.ZipInfo.from_file(file, archive_name(name, lang))
                info.compress_type = zipfile.ZIP_DEFLATED
                info.compress_level = 1
                with file.open('rb') as src, z.open(info, 'w', force_zip64=True) as out:
                    sha = hashlib.sha256()
                    while chunk := src.read(2**20):
                        sha.update(chunk)
                        out.write(chunk)
                if sha.hexdigest() != hashes[name]:
                    raise ValueError('SHA-256 mismatch: ' + name)


def csharp_array(values):
    return 'new string[] {' + ', '.join(json.dumps(t, ensure_ascii=False) for t in values) + '}'


def compile_stub(inputs, work, hashes, lang):
    strings = json.loads((HERE / 'strings.json').read_text(encoding='utf-8'))
    cultures = ['en', 'zh-CN', 'ja', 'ru', 'de', 'fr'] if lang == 'en' else ['zh-CN']
    labels = ['static partial class Copy {',
              f'internal static readonly string[] Cultures = {csharp_array(cultures)};',
              f'internal static readonly string[] Names = {csharp_array([strings["Language"][c] for c in cultures])};']
    for key, translations in strings.items():
        if key == 'Language':
            continue
        if key in ('Title', 'Product', 'Description'):
            labels.append(f'public const string {key} = {json.dumps(translations[lang], ensure_ascii=False)};')
            continue
        placeholders = sorted(re.findall(r'{[^}]+}', translations['en']))
        for c in cultures:
            if not translations.get(c) or sorted(re.findall(r'{[^}]+}', translations[c])) != placeholders:
                raise ValueError(f'Missing translation or placeholder: {c} {key}')
        labels.append(f'static readonly string[] _{key} = {csharp_array([translations[c] for c in cultures])};')
        labels.append(f'public static string {key} {{ get {{ return _{key}[Index]; }} }}')
    labels.append('}')
    # Pin the original content, even when the user installs from an extracted ZIP.
    lines = labels + ['partial class Package {', f'internal const string ZipName = "{BASE}{lang}.zip";',
             'internal static readonly Asset[] All = new Asset[] {']
    for name, f in inputs.items():
        lines.append(f'new Asset("{archive_name(name, lang)}", {f.stat().st_size}L, "{hashes[name]}"),')
    generated = work / 'Assets.cs'
    generated.write_text('\n'.join(lines) + '}; }\n', encoding='utf-8')
    cmd = Path(os.environ['WINDIR']) / 'Microsoft.NET/Framework64/v4.0.30319/csc.exe'
    stub = work / EDITIONS[lang][1]
    subprocess.run([cmd, '/nologo', '/target:winexe', '/platform:x64', '/optimize+', '/codepage:65001',
                    '/out:' + str(stub), '/win32manifest:' + str(HERE / 'app.manifest'),
                    '/win32icon:' + str(HERE.parent / 'launcher/assets/icon.ico'),
                    '/r:System.Web.Extensions.dll', '/r:System.IO.Compression.dll',
                    '/r:System.Windows.Forms.dll', '/r:System.Drawing.dll',
                    '/resource:' + str(inputs['Anima-LICENSE.md']) + ',Anima.txt',
                    '/resource:' + str(inputs['LICENSE']) + ',Desktop.txt',
                    '/resource:' + str(inputs['NOTICE.txt']) + ',Notice.txt',
                    generated, *sorted(HERE.glob('*.cs'))], check=True)
    return stub


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('stage', choices=['resources', 'compile', 'finish', 'all'])
    parser.add_argument('work', type=Path)
    parser.add_argument('models', nargs='+', type=Path)
    parser.add_argument('--lang', choices=[*EDITIONS, 'both'], default='both')
    args = parser.parse_args()
    root = args.work.resolve()
    for lang in (EDITIONS if args.lang=='both' else [args.lang]):
        folder, app, _, notice, _ = EDITIONS[lang]
        work = root / lang
        work.mkdir(exist_ok=True)
        dest = root.parent / folder
        inputs = {k: next(p / k for p in ([root] if '/' not in k else args.models) if (p / k).is_file())
                  for k in FILES}
        inputs['NOTICE.txt'] = HERE / notice
        hashes = {**FILES, 'NOTICE.txt': hashlib.sha256(inputs['NOTICE.txt'].read_bytes()).hexdigest()}
        temp = work / 'Resources.zip'
        base = dest / (BASE + lang)
        if args.stage in ('resources', 'all'):
            package(temp, inputs, hashes, lang)
        if args.stage in ('compile', 'all'):
            compile_stub(inputs, work, hashes, lang)
        if args.stage in ('finish', 'all'):
            stub = work / app
            if not temp.is_file() or not stub.is_file():
                raise FileNotFoundError('Build resources and compile the installer first')
            dest.mkdir(exist_ok=True)
            if any(Path(str(base)+ext).exists() for ext in ('.zip','.exe','.sha256')):
                raise FileExistsError(base)
            with zipfile.ZipFile(temp, 'a') as z:
                if set(z.namelist()) != {archive_name(key,lang) for key in inputs}:
                    raise ValueError('Unexpected archive entries')
                z.write(stub, app)
            temp.rename(Path(str(base) + '.zip'))
            shutil.copyfile(stub, Path(str(base) + '.exe'))
            with Path(str(base) + '.sha256').open('x', encoding='ascii') as checks:
                for ext in ('.exe', '.zip'):
                    file = Path(str(base) + ext)
                    with file.open('rb') as src:
                        checks.write(f"{hashlib.file_digest(src, 'sha256').hexdigest()}  {file.name}\n")


if __name__ == '__main__':
    main()
