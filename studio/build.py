"""Turn the first reviewed example into an editable, one-slide handout."""
from pathlib import Path
from shutil import copyfile
from xml.dom import minidom
from zipfile import ZipFile, ZIP_DEFLATED
import json

root = Path(__file__).resolve().parent
out = root / 'dist'
out.mkdir(exist_ok=True)
example = root.parent / 'examples'
for filename in ['index.html', 'studio.css', 'notice.js']:
    copyfile(root / filename, out / filename)
copyfile(example / 'reference.jpg', out / 'reference.jpg')
copyfile(root / 'node_modules/jszip/dist/jszip.min.js', out / 'jszip.min.js')
copyfile(root / 'node_modules/jszip/LICENSE.markdown', out / 'jszip-license.txt')

# Take positions and font sizes from the actual editable slide.
def first(node, name):
    return node.getElementsByTagName(name)[0]

def frame(shape):
    off, ext = (first(first(shape, 'a:xfrm'), q) for q in ('a:off','a:ext'))
    return [float(node.getAttribute(key))/9525 for node,key in
            ((off,'x'),(off,'y'),(ext,'cx'),(ext,'cy'))]

def layout(slide):
    items = []
    for shape in slide.getElementsByTagName('p:sp'):
        field = {'name':first(shape,'p:cNvPr').getAttribute('name'),'box':frame(shape)}
        if shape.getElementsByTagName('a:t'):
            r = first(shape,'a:rPr')
            field.update(text=first(shape,'a:t').firstChild.data,
                         size=int(r.getAttribute('sz'))/75,
                         bold=r.getAttribute('b')=='1', italic=r.getAttribute('i')=='1',
                         align=first(shape,'a:defPPr').getAttribute('algn'),
                         color=first(r,'a:srgbClr').getAttribute('val'))
        else:
            field.update(color=first(shape,'a:srgbClr').getAttribute('val'))
        items.append(field)
    return {'shapes':items,'photo':frame(first(slide,'p:pic')),
            'paper':first(first(slide,'p:bg'),'a:srgbClr').getAttribute('val')}

def remove(element):
    element.parentNode.removeChild(element)

with ZipFile(example/'nanjing.pptx') as original, ZipFile(out/'base.pptx','w',ZIP_DEFLATED) as base:
    assert original.read('ppt/media/image.png')==(example/'nanjing-print.png').read_bytes()
    for name in original.namelist():
        if name in ('ppt/slides/slide2.xml','ppt/slides/_rels/slide2.xml.rels',
                    'ppt/notesSlides/notesSlide2.xml','ppt/notesSlides/_rels/notesSlide2.xml.rels'):
            continue
        data=original.read(name)
        if name=='ppt/slides/slide1.xml':
            model=layout(minidom.parseString(data))
            (out/'layout.json').write_text(json.dumps(model, ensure_ascii=False),encoding='utf-8')
        if name in ('ppt/presentation.xml','ppt/_rels/presentation.xml.rels','[Content_Types].xml',
                    'ppt/notesSlides/notesSlide1.xml','docProps/app.xml','docProps/core.xml'):
            doc=minidom.parseString(data)
            if name=='ppt/presentation.xml':
                ids=doc.getElementsByTagName('p:sldId')
                assert len(ids)==2
                remove(ids[1])
            elif name.endswith('.rels'):
                for rel in doc.getElementsByTagName('Relationship'):
                    if rel.getAttribute('Target').endswith('/slide2.xml'):
                        remove(rel)
            elif name=='[Content_Types].xml':
                for part in doc.getElementsByTagName('Override'):
                    if part.getAttribute('PartName').endswith(('/slide2.xml','/notesSlide2.xml')):
                        remove(part)
            elif name=='docProps/app.xml':
                for tag in ['ap:Slides','ap:Notes']:
                    first(doc,tag).firstChild.data='1'
            elif name=='docProps/core.xml':
                first(doc,'dc:title').firstChild.data='行程通知'
            else:
                first(doc,'a:t').firstChild.data='请在选择窗格中按名称编辑出发时间、站名与行程信息。'
            data=doc.toxml(encoding='utf-8')
        base.writestr(name,data)
