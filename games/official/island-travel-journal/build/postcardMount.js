// The host preserves the original portrait at the lower right of local postcards.
// Opaque illustrations get a paper mount at those exact coordinates. A cut-out
// can sit directly in the landscape. Generated CGs keep their own composition.
const stockWidth=960, stockHeight=680;

export function createPostcardMount() {
  const portraits=new Map(), images=new Map();
  let closed=false;

  function loadImage(src) {
    if(!src || closed)return Promise.resolve(null);
    const image=new Image();
    return new Promise(resolve=>{
      const stop=ok=>{
        clearTimeout(timer);image.onload=image.onerror=null;images.delete(image);
        resolve(ok && !closed ? image : null);
      };
      const timer=setTimeout(()=>stop(false),1200);
      images.set(image,()=>stop(false));
      image.onload=()=>stop(true);image.onerror=()=>stop(false);
      image.crossOrigin='anonymous';image.src=src;
    });
  }
  function portraitShape(src) {
    if(!portraits.has(src))portraits.set(src,loadImage(src).then(im=>{
      if(!im)return null;
      const sample=document.createElement('canvas');sample.width=sample.height=8;
      const ink=sample.getContext('2d',{willReadFrequently:true});ink.drawImage(im,0,0,8,8);
      const pixels=ink.getImageData(0,0,8,8).data;
      const border=[0,2,5,7,16,23,40,47,56,58,61,63];
      if(border.filter(i=>pixels[i*4+3]>224).length<10)return null;
      const scale=Math.min(370/im.naturalWidth,550/im.naturalHeight);
      return {w:Math.round(im.naturalWidth*scale),h:Math.round(im.naturalHeight*scale)};
    }).catch(()=>null));
    return portraits.get(src);
  }
  async function mount(src,photo,state,baked=false) {
    const reference=state.expressions?.[photo.emotion] || state.standing || state.avatar;
    if(!reference || !src || closed)return src;
    try {
      const shape=await portraitShape(reference);
      if(!shape || closed)return src;
      const image=await loadImage(src);
      if(!image || closed)return src;
      const canvas=document.createElement('canvas');
      canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
      const ink=canvas.getContext('2d');
      ink.scale(canvas.width/stockWidth,canvas.height/stockHeight);
      ink.drawImage(image,0,0,stockWidth,stockHeight);
      const left=950-shape.w,top=stockHeight-shape.h,spine=Math.max(540,left-26);
      const paper=ink.createLinearGradient(spine,0,stockWidth,0);
      paper.addColorStop(0,'#b9a781');paper.addColorStop(.027,'#f3e9cd');
      paper.addColorStop(.09,'#faf1d8');paper.addColorStop(1,'#eee0be');
      ink.fillStyle=paper;ink.fillRect(spine,0,stockWidth-spine,stockHeight);
      ink.fillStyle='#9e896322';
      for(let row=4;row<stockHeight;row+=4)ink.fillRect(spine+6,row,stockWidth-spine-6,.55);
      ink.strokeStyle='#537a70';ink.lineWidth=1.25;ink.setLineDash([3,5]);
      ink.beginPath();ink.moveTo(spine+7,0);ink.lineTo(spine+7,stockHeight);ink.stroke();ink.setLineDash([]);
      const indent=spine+17,w=stockWidth-indent-11;
      ink.textBaseline='middle';ink.fillStyle='#37665e';ink.font='600 19px "Microsoft YaHei",sans-serif';
      ink.fillText(photo.name||'环岛留影',indent+4,top*.28,w-8);
      ink.fillStyle='#796647';ink.font='15px "Microsoft YaHei",sans-serif';
      ink.fillText([photo.day&&'第 '+photo.day+' 日',photo.slot].filter(Boolean).join('  /  '),indent+4,top*.59,w-8);
      ink.strokeStyle='#9e8056';ink.lineWidth=.8;ink.beginPath();
      ink.moveTo(indent,top*.77);ink.lineTo(stockWidth-11,top*.77);ink.stroke();
      ink.shadowColor='rgba(61,44,23,.35)';ink.shadowBlur=5;ink.shadowOffsetX=-1;ink.shadowOffsetY=2;
      ink.fillStyle='#fff9e7';ink.fillRect(left-5,top-5,shape.w+10,shape.h+7);
      ink.shadowBlur=ink.shadowOffsetX=ink.shadowOffsetY=0;
      if(!baked)return canvas.toDataURL('image/jpeg',.90);
      ink.drawImage(image,left/stockWidth*image.naturalWidth,top/stockHeight*image.naturalHeight,
        shape.w/stockWidth*image.naturalWidth,shape.h/stockHeight*image.naturalHeight,left,top,shape.w,shape.h);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/webp',.95));
      if(!blob || closed)return src;
      // The game lives in an opaque sandbox. A data URL remains usable while
      // Vue and the WebGL overlay exchange the displayed print during a fade.
      return await new Promise(resolve=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(closed?src:reader.result);
        reader.onerror=()=>resolve(src);reader.readAsDataURL(blob);
      });
    } catch { return src; }
  }
  function dispose() {
    closed=true;for(const stop of images.values())stop();portraits.clear();
  }
  return {mount,dispose};
}
