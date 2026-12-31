const $=id=>document.getElementById(id),msg=t=>$('status').textContent=t
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(['plate','place','event'].map(k=>$(k).value.trim()).filter(Boolean).join('\n'));$('copy').textContent='已复制'}catch{$('copy').textContent='请长按文字复制'}}
const token=location.hash.slice(1)
history.replaceState(null,'',location.pathname)
if(!/^[a-f0-9]{32}$/.test(token))msg('请从车机「行车取证」扫码打开')
else{
 const peer=new Peer({config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}})
 let meta,count=0,parts=[],done=false
 const timer=setTimeout(()=>stop('连接过期，请重新扫码'),300000)
 function stop(t){if(done)return;done=true;clearTimeout(timer);msg(t);$('pin').textContent='';peer.destroy()}
 peer.on('error',()=>stop('连接失败，建议使用同一个 Wi-Fi 并重新扫码'))
 peer.on('open',()=>{
  const c=peer.connect('dash-'+token,{reliable:true,serialization:'binary'})
  c.on('error',()=>stop('连接失败'));c.on('close',()=>stop('连接已断开'))
  c.on('open',()=>{
   const pin=String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,'0')
   $('pin').textContent=pin;msg('请在车机上核对配对码并确认发送');c.send('pair:'+pin)
  })
  c.on('data',data=>{
   if(done)return
   try{
    if(!meta){
     if(typeof data!=='string'||data.length>2048)throw Error()
     meta=JSON.parse(data)
     if(!Number.isInteger(meta.size)||meta.size<1||meta.size>268435456||typeof meta.name!=='string'||!meta.name.endsWith('.mp4')&&!meta.name.endsWith('.MP4'))throw Error()
     $('pin').textContent='';$('progress').hidden=false;$('progress').max=meta.size;c.send('next');return
    }
    if(!(data instanceof ArrayBuffer)||!data.byteLength||count+data.byteLength>meta.size)throw Error()
    parts.push(data);count+=data.byteLength;$('progress').value=count;msg('接收中 '+Math.floor(100*count/meta.size)+'%')
    if(count===meta.size){
     const f=new File(parts,meta.name.replace(/[/\\]/g,'_'),{type:'video/mp4'})
     parts=[];$('player').src=$('download').href=URL.createObjectURL(f);$('download').download=f.name
     $('received').hidden=false;$('progress').hidden=true
     if(navigator.canShare?.({files:[f]})){
      $('share').hidden=false;$('share').onclick=async()=>{try{await navigator.share({files:[f]})}catch{}}
     }
     msg(meta.label+' · '+f.name+' · 请先保存视频');done=true;clearTimeout(timer);c.send('done');setTimeout(()=>peer.destroy(),1000)
    }else if(count%1048576===0)c.send('next')
   }catch(e){console.error(e.stack,typeof data,data?.constructor?.name);stop('视频不完整，请重新扫码')}
  })
 })
}

