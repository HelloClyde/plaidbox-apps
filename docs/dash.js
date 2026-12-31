const $=id=>document.getElementById(id),msg=t=>$('status').textContent=t
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(['plate','place','event','point'].map(k=>$(k).value.trim()).filter(Boolean).join('\n'));$('copy').textContent='已复制'}catch{$('copy').textContent='请长按文字复制'}}
const token=location.hash.slice(1)
history.replaceState(null,'',location.pathname)
const point=$('point'),locate=$('locate'),hint=$('locStatus')
let generation=0
function timestamp(ms){
 const d=new Date(ms),pad=n=>String(n).padStart(2,'0')
 return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())
}
$('clear').onclick=()=>{
 generation++;point.value='';point.hidden=$('clear').hidden=true
 hint.textContent='';locate.disabled=false;$('copy').textContent='复制备忘'
}
locate.onclick=()=>{
 if(point.value&&!confirm('替换上一次记录？'))return
 const id=++generation
 point.value='手机记录时间 '+timestamp(Date.now())
 point.hidden=$('clear').hidden=false;locate.disabled=true
 $('copy').textContent='复制备忘';hint.textContent='时间已记录，正在获取手机位置…'
 function fail(){
  if(id!==generation)return
  hint.textContent='本次只记录了时间，请手动补充事发道路。';locate.disabled=false
 }
 if(!navigator.geolocation)return fail()
 try{navigator.geolocation.getCurrentPosition(pos=>{
  if(id!==generation)return
  const c=pos.coords
  point.value+='\n手机定位时间 '+timestamp(pos.timestamp)+'\n纬度 '+c.latitude.toFixed(6)+'  经度 '+c.longitude.toFixed(6)+'  精度约 '+Math.ceil(c.accuracy)+' 米'
  hint.textContent='仅保留在本页，切换页面前请复制备忘。';locate.disabled=false
 },fail,{enableHighAccuracy:true,timeout:10000,maximumAge:0})}catch{fail()}
}
if(token==='mark'){
 document.querySelector('h1').textContent='乘客记点'
 msg('行驶中请由乘客操作。记点不会保存行车记录仪录像。')
}
else if(!/^[a-f0-9]{32}$/.test(token))msg('请从车机「行车取证」扫码打开')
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

