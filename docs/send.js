const info=document.querySelector('#status'),pick=document.querySelector('#pick'),file=document.querySelector('#file'),progress=document.querySelector('progress')
const token=location.hash.slice(1)
let peer,c,finished=false
function stop(msg){if(finished)return;finished=true;info.textContent=msg;pick.disabled=true;clearTimeout(timer);peer?.destroy()}
const timer=setTimeout(()=>stop('连接超时，请重新扫码，或换用同一 Wi-Fi。'),45000)
if(!/^[a-f0-9]{32}$/.test(token))stop('请在游戏库点「手机传游戏」，再扫码打开。')
else{
 peer=new Peer({config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}})
 peer.on('error',()=>stop('无法连接，请重新扫码。'))
 peer.on('open',()=>{
 c=peer.connect('gba-'+token,{reliable:true,serialization:'raw'})
 c.on('open',()=>{clearTimeout(timer);info.textContent='已连接 · 请选择文件';pick.disabled=false})
 c.on('close',()=>stop('连接已结束，请查看车机游戏库。'))
 c.on('error',()=>stop('传输中断，请重试'))
 c.on('data',s=>{if(s==='ok')send().catch(()=>stop('传输失败'));if(s==='done')stop('已保存到游戏库，可以关闭页面了。');if(s==='no')stop('车机未接收，请重新扫码。')})
 })
}
pick.onclick=()=>file.click()
let data
file.onchange=async()=>{
 const f=file.files[0];if(!f)return
 if(!/\.gba$/i.test(f.name)||f.size<192||f.size>33554432){info.textContent='请选择不超过 32 MiB 的 .gba';return}
 pick.disabled=true;data=await f.arrayBuffer()
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data))).join('-')
 c.send(JSON.stringify({name:f.name.slice(-120),size:f.size,hash}))
 info.textContent='等待车机确认 · '+f.name
}
async function send(){
 info.textContent='传输中，保持页面打开'
 for(let i=0;i<data.byteLength;i+=16384){
  while(c.dataChannel.bufferedAmount>262144&&!finished)await new Promise(r=>setTimeout(r,16))
  if(finished)return
  c.send(data.slice(i,i+16384));progress.value=Math.min(1,(i+16384)/data.byteLength)
 }
 info.textContent='正在校验并保存…'
}
