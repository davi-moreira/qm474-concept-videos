(function(){
  var v=document.getElementById('v'),cc=document.getElementById('ccbtn'),btns=[].slice.call(document.querySelectorAll('.speeds button'));
  var KEY='qm474-concept-speed',CK='qm474-concept-cc';
  function setRate(r){v.playbackRate=r;btns.forEach(function(b){b.classList.toggle('sel',parseFloat(b.dataset.r)===r)});try{localStorage.setItem(KEY,r)}catch(e){}}
  function track(){return v.textTracks&&v.textTracks[0]}
  function setCC(on){var t=track();if(t)t.mode=on?'showing':'hidden';cc.classList.toggle('on',on);cc.setAttribute('aria-pressed',on);try{localStorage.setItem(CK,on?'1':'0')}catch(e){}}
  var r=1;try{r=parseFloat(localStorage.getItem(KEY))||1}catch(e){}
  btns.forEach(function(b){b.addEventListener('click',function(){setRate(parseFloat(b.dataset.r))})});
  v.addEventListener('loadedmetadata',function(){setRate(r)});v.addEventListener('ratechange',function(){btns.forEach(function(b){b.classList.toggle('sel',parseFloat(b.dataset.r)===v.playbackRate)})});
  setRate(r);
  var on=true;try{on=localStorage.getItem(CK)!=='0'}catch(e){}
  if(cc){setCC(on);v.addEventListener('loadedmetadata',function(){setCC(on)});
  cc.addEventListener('click',function(){on=!on;setCC(on)});}
  var rates=btns.map(function(b){return parseFloat(b.dataset.r)});
  document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT')return;
    if(e.key===' '){e.preventDefault();v.paused?v.play():v.pause()}
    else if(e.key==='ArrowRight'){v.currentTime+=5}else if(e.key==='ArrowLeft'){v.currentTime-=5}
    else if(e.key==='c'&&cc){on=!on;setCC(on)}
    else if(e.key==='>'||e.key==='<'){var i=rates.indexOf(v.playbackRate);i=e.key==='>'?Math.min(i+1,rates.length-1):Math.max(i-1,0);setRate(rates[i<0?1:i])}});
})();
