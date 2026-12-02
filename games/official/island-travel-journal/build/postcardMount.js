// Mount the expression in the exposure. The host prints the paper and caption.
export function createPostcardMount() {
  const portraits=new Map(),loading=new Set();
  let closed=false;

  function loadImage(src) {
    return new Promise(resolve=>{
      const image=new Image();
      function finish(ok){
        clearTimeout(timer);loading.delete(cancel);image.onload=image.onerror=null;
        resolve(ok && !closed ? image : null);
      }
      const cancel=()=>finish(false),timer=setTimeout(cancel,1800);
      loading.add(cancel);image.onload=()=>finish(true);image.onerror=cancel;
      image.crossOrigin='anonymous';image.src=src;
    });
  }
  async function getPortrait(src) {
    if(!portraits.has(src))portraits.set(src,loadImage(src).then(image=>{
      if(!image)return null;
      const sample=document.createElement('canvas');sample.width=sample.height=8;
      const ctx=sample.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(image,0,0,8,8);
      const rgba=ctx.getImageData(0,0,8,8).data;
      const border=[0,2,5,7,16,23,40,47,56,58,61,63];
      return {image,opaque:border.filter(i=>rgba[i*4+3]>224).length>=10};
    }).catch(()=>null));
    const portrait=await portraits.get(src);
    if(!portrait)portraits.delete(src);
    return portrait;
  }
  async function mount(src,photo,state) {
    const reference=state.expressions?.[photo.emotion] || state.standing || state.avatar;
    const unmounted={image:src,portraitMounted:false};
    if(!reference || !src || closed)return unmounted;
    try{
      const [scene,portrait]=await Promise.all([loadImage(src),getPortrait(reference)]);
      if(!scene || !portrait || closed)return unmounted;
      const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
      const w=canvas.width=scene.naturalWidth,h=canvas.height=scene.naturalHeight;
      ctx.drawImage(scene,0,0);
      const {image,opaque}=portrait;
      const scale=Math.min(w*(opaque?.30:.38)/image.naturalWidth,h*(opaque?.40:.54)/image.naturalHeight);
      const pw=image.naturalWidth*scale,ph=image.naturalHeight*scale;
      ctx.translate(w*.966-pw,h*(opaque?.956:.995)-ph);
      ctx.shadowColor='rgba(49,64,52,.24)';ctx.shadowBlur=7;ctx.shadowOffsetY=3;
      if(opaque){
        ctx.rotate(-.038);ctx.fillStyle='#f5eedc';ctx.fillRect(-4,-4,pw+8,ph+9);
        ctx.shadowColor='transparent';
      }
      ctx.drawImage(image,0,0,pw,ph);
      if(opaque){
        ctx.fillStyle='#e5d9bb';ctx.beginPath();
        ctx.moveTo(pw-9,ph+5);ctx.lineTo(pw+4,ph-8);ctx.lineTo(pw+4,ph+5);ctx.fill();
      }
      return {image:canvas.toDataURL('image/jpeg',.92),portraitMounted:true};
    }catch{return unmounted;}
  }
  function dispose(){closed=true;for(const cancel of loading)cancel();portraits.clear();}
  return {mount,dispose};
}
