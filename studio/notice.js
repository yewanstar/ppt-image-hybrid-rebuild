'use strict';

const $ = selector => document.querySelector(selector);
const slide = $('#slide'), statusLine = $('#status'), save = $('#export');
const fields = new Map();
const fileType = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
let model, source, artwork, artUrl, revision=0, saving=false, inspecting=false, photoError='';
const sample = {'出发时刻':'17:20','路线类别':'打车返程','到达地点':'新街口站 20 口见'};
const primary = ['出发时刻','到达时刻','路线类别','出发地点','到达地点'];
const names = {'到达时刻':'到达时刻','路线类别':'交通方式','出发地点':'出发地','到达地点':'会合地点'};

async function readAsset(name){
  const result=await fetch(name);
  if(!result.ok)throw Error('资源未载入，请刷新重试。');
  return result;
}
function position(node,box){
  const [left,top,width,height]=box;
  Object.assign(node.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
}
function selectVersion(original){
  inspecting=original;
  $('#original').hidden=!original;
  slide.hidden=original;
  $('#before').setAttribute('aria-pressed',String(original));
  $('#after').setAttribute('aria-pressed',String(!original));
  $('#outline').disabled=original;
  refresh();
}
function register(shape){
  const node=document.createElement(shape.text?'span':'div');
  position(node,shape.box);
  slide.append(node);
  if(!shape.text){node.style.background='#'+shape.color;return}
  const name=shape.name;
  Object.assign(node.style,{
    fontWeight:shape.bold?'700':'400',fontStyle:shape.italic?'italic':'normal',
    justifyContent:shape.align==='r'?'flex-end':'flex-start',fontSize:shape.size+'px',color:'#'+shape.color
  });
  const label=document.createElement('label'),input=document.createElement('input');
  label.textContent=names[name]||name;
  label.append(input);
  input.value=sample[name]??shape.text;
  input.name=name;
  input.autocomplete='off';
  input.required=true;
  if(name.endsWith('时刻')){
    label.className='clock';input.inputMode='numeric';input.maxLength=5;
  } else label.className='wide';
  input.addEventListener('focus',()=>{node.classList.add('active');input.select()});
  input.addEventListener('blur',()=>node.classList.remove('active'));
  input.addEventListener('input',()=>{
    if(name.endsWith('时刻')&&/^\d{4}$/.test(input.value))input.value=input.value.slice(0,2)+':'+input.value.slice(-2);
    selectVersion(false);
  });
  fields.set(name,{node,shape,label,input});
}
function setArt(bytes){
  if(artUrl) URL.revokeObjectURL(artUrl);
  artUrl=URL.createObjectURL(new Blob([bytes],{type:'image/png'}));
  artwork.src=artUrl;
}
const ctx=document.createElement('canvas').getContext('2d');
function refresh(){
  const changes=[];
  let error=photoError;
  for(const [name,{node,input,shape}] of fields){
    const value=input.value.trim();
    const text=(name==='行程编号'&&value===shape.text.trim())?shape.text:value;
    node.textContent=text;
    if(text!==shape.text)changes.push(names[name]||name);
    ctx.font=(shape.italic?'italic ':'')+(shape.bold?'bold ':'')+shape.size+'px "PingFang SC","Microsoft YaHei",sans-serif';
    let issue='';
    if(!text)issue='请填写'+(names[name]||name)+'。';
    else if(name.endsWith('时刻')&&!clock.test(value))issue='时间用 24 小时制，例如 17:20。';
    else if(ctx.measureText(text).width>shape.box[2]-3)issue='「'+(names[name]||name)+'」超出文本框，请缩短文字。';
    input.setAttribute('aria-invalid',String(!!issue));
    if(issue)error||=issue;
  }
  if(!error&&fields.get('出发时刻').input.value>=fields.get('到达时刻').input.value)error='同一天的到达时间应晚于出发时间。';
  if(replacement)changes.push('插画');
  $('#outline').hidden=inspecting;
  const edited=inspecting||replacement||Object.entries(sample).some(([name,value])=>fields.get(name).input.value!==value)
    ||[...fields].some(([name,{input,shape}])=>!(name in sample)&&input.value!==shape.text);
  $('#context').textContent=edited?(inspecting?'原图 · 玄武湖返程手记':'南京 · 单页 PPT 改稿'):'晚五分钟出发，改打车。和朋友约好的时间照旧。';
  $('#reset-art').hidden=!replacement&&!photoError;
  $('#delta').textContent=inspecting?'原图 · 17:15 出发，18:05 到达':changes.length?'已改 '+changes.length+' 处 · '+changes.join('、'):'已恢复原图内容';
  statusLine.textContent=error;
  save.disabled=!!error||saving||uploading||inspecting;
  return !error;
}
let replacement=null, originalBytes, uploading=false;
async function changePhoto(){
  const current=++revision, file=$('#photo').files[0];
  photoError='';uploading=true;refresh();
  try{
    let bytes=originalBytes;
    if(file){
      if(file.size>8*1024*1024)throw Error('图片超过 8 MB，请选小一些的 PNG。');
      bytes=await file.arrayBuffer();
      const header=new DataView(bytes);
      if(bytes.byteLength<24||header.getUint32(0)!==0x89504e47||header.getUint32(4)!==0x0d0a1a0a)throw Error('请选择 PNG 插画。');
      if(header.getUint32(16)!==header.getUint32(20)||header.getUint32(16)>4096)throw Error('请选择边长不超过 4096 像素的正方形 PNG。');
      const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));bitmap.close();
    }
    if(current!==revision)return;
    replacement=file?bytes:null;setArt(bytes);
  }catch(e){if(current===revision)photoError=e.message||'图片读取失败，请重新选择。'}
  finally{if(current===revision){uploading=false;selectVersion(false)}}
}
function parse(text){
  const xml=new DOMParser().parseFromString(text,'application/xml');
  if(xml.querySelector('parsererror'))throw Error('幻灯片格式有误。');
  return xml;
}
function objects(doc){
  const entries=new Map();
  for(const shape of doc.getElementsByTagNameNS('*','sp')){
    const name=shape.getElementsByTagNameNS('*','cNvPr')[0]?.getAttribute('name');
    const runs=shape.getElementsByTagNameNS('*','t');
    if(!runs.length)continue;
    if(runs.length!==1||!name||entries.has(name))throw Error('请先核对模板中的文本框命名和段落。');
    entries.set(name,runs[0]);
  }
  return entries;
}
async function download(e){
  e.preventDefault();
  if(saving||uploading||inspecting||!refresh())return;
  saving=true;save.disabled=true;statusLine.textContent='正在核对文本框和图片…';
  const values=new Map([...fields].map(([n,f])=>[n,f.node.textContent]));
  const picture=replacement;
  $('#editor').querySelectorAll('input,button').forEach(n=>n.disabled=true);
  try{
    const zip=await JSZip.loadAsync(source);
    const name='ppt/slides/slide1.xml';
    const xml=parse(await zip.file(name).async('string'));
    const nodes=objects(xml);
    if(nodes.size!==values.size)throw Error('请检查模板中的文本框数量。');
    for(const [key,value] of values){
      const node=nodes.get(key);
      if(!node)throw Error('模板缺少「'+key+'」。');
      node.textContent=value;
    }
    const write=(key,doc)=>zip.file(key,new XMLSerializer().serializeToString(doc));
    write(name,xml);
    if(picture)zip.file('ppt/media/image.png',picture);
    const notesName='ppt/notesSlides/notesSlide1.xml';
    const notes=parse(await zip.file(notesName).async('string'));
    const lines=notes.getElementsByTagNameNS('*','t');
    lines[1].textContent='版式参考 https://github.com/yewanstar/ppt-image-hybrid-rebuild';
    if(picture)lines[2].textContent='插画来自本次选择的本地文件。';
    write(notesName,notes);
    const bytes=await zip.generateAsync({type:'uint8array',compression:'DEFLATE',compressionOptions:{level:4}});
    const check=await JSZip.loadAsync(bytes,{checkCRC32:true});
    const result=objects(parse(await check.file(name).async('string')));
    if([...values].some(([k,v])=>result.get(k)?.textContent!==v))throw Error('文字回读有差异，请重新生成。');
    if(!check.file('ppt/media/image.png')||check.file('ppt/slides/slide2.xml'))throw Error('请核对模板页数和插画。');
    const a=document.createElement('a');
    a.download='行程通知-'+values.get('出发时刻').replace(':','')+'.pptx';
    a.href=URL.createObjectURL(new Blob([bytes],{type:fileType}));document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    statusLine.textContent='已生成 1 页，8 个文本框可分别修改。';
  }catch(error){statusLine.textContent=error.message}
  finally{
    saving=false;
    $('#editor').querySelectorAll('input,button').forEach(n=>n.disabled=false);
    save.disabled=inspecting;
  }
}
async function init(){
  [model,source]=await Promise.all([readAsset('layout.json').then(r=>r.json()),readAsset('base.pptx').then(r=>r.arrayBuffer())]);
  const zip=await JSZip.loadAsync(source);
  originalBytes=await zip.file('ppt/media/image.png').async('arraybuffer');
  artwork=document.createElement('img');artwork.alt='通知页插画';
  position(artwork,model.photo);slide.append(artwork);setArt(originalBytes);
  slide.style.background='#'+model.paper;
  for(const shape of model.shapes)register(shape);
  for(const key of primary)$('#primary').append(fields.get(key).label);
  for(const [key,field] of fields)if(!primary.includes(key))$('#extra').append(field.label);
  new ResizeObserver(([entry])=>{slide.style.transform='scale('+entry.contentRect.width/1280+')'}).observe($('.board'));
  $('#before').onclick=()=>selectVersion(true);
  $('#after').onclick=()=>selectVersion(false);
  $('#photo').onchange=changePhoto;
  $('#reset-art').onclick=()=>{
    $('#photo').value='';
    changePhoto();
  };
  $('#outline').onclick=e=>{
    const on=slide.classList.toggle('boxes');
    e.currentTarget.textContent=on?'隐藏文本框':'显示文本框';
    e.currentTarget.setAttribute('aria-pressed',String(on));
  };
  $('#reset').onclick=()=>{
    revision++;uploading=false;photoError='';replacement=null;$('#photo').value='';setArt(originalBytes);
    for(const {input,shape} of fields.values())input.value=shape.text;
    selectVersion(false);
  };
  $('#editor').onsubmit=download;
  refresh();
}
init().catch(err=>{statusLine.textContent='读取模板失败，请刷新页面重试。';console.error(err)});
