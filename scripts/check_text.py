"""Locate exact strings inside regular PowerPoint text shapes, in slide order."""
import argparse
from pathlib import PurePosixPath
import posixpath
from xml.etree import ElementTree as ET
from zipfile import BadZipFile, ZipFile


def boxes(archive, page):
    presentation = ET.fromstring(archive.read('ppt/presentation.xml'))
    slide_ids = presentation.findall('./{*}sldIdLst/{*}sldId')
    if not 1 <= page <= len(slide_ids):
        raise ValueError(f'页码超出范围，文稿共 {len(slide_ids)} 页')
    rel_id = next(v for k, v in slide_ids[page - 1].items() if k.endswith('}id'))
    rels = ET.fromstring(archive.read('ppt/_rels/presentation.xml.rels'))
    target = next(r.attrib['Target'] for r in rels if r.get('Id') == rel_id)
    path = posixpath.normpath(str(PurePosixPath('/ppt') / target)).lstrip('/')
    slide = ET.fromstring(archive.read(path))
    for shape in slide.findall('.//{*}sp'):
        name = shape.find('./{*}nvSpPr/{*}cNvPr')
        body = shape.find('./{*}txBody')
        if body is None or name is None or name.get('hidden') in ('1', 'true'):
            continue
        lines = [''.join(t.text or '' for t in p.findall('.//{*}t'))
                 for p in body.findall('./{*}p')]
        yield name.get('name') or '未命名', '\n'.join(lines).strip()


def main():
    cli = argparse.ArgumentParser(description='逐项查找独立文字形状，整框匹配，页码从 1 开始。')
    cli.add_argument('file')
    cli.add_argument('--page', type=int, default=1)
    cli.add_argument('text', nargs='+')
    args = cli.parse_intermixed_args()
    try:
        with ZipFile(args.file) as archive:
            shapes = list(boxes(archive, args.page))
    except (BadZipFile, OSError, KeyError, ValueError, StopIteration, ET.ParseError) as exc:
        cli.error(f'无法读取指定页面 {exc}')
    missing = False
    for text in args.text:
        found = [name for name, content in shapes if content and content == text.strip()]
        missing |= not found
        print(f'第 {args.page} 页　{text}　' + ('、'.join(found) if found else '未找到独立文本框'))
    return int(missing)


if __name__ == '__main__':
    raise SystemExit(main())
