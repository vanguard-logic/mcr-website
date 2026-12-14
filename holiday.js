/* Temporary Christmas / New Year look. Active 14 Dec to 6 Jan. */
(function(){
var n=new Date(),m=n.getMonth(),d=n.getDate(),P=window.HOLIDAY_PREVIEW;
if(!((m===11&&d>=14)||(m===0&&d<=6))&&!P)return;
var NY=(m===11&&d>=26)||m===0||window.HOLIDAY_FIREWORKS;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function snow(c){return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="26" viewBox="0 0 240 26"><path fill="'+c+'" d="M0 0H240V9C228 9 228 22 218 22S208 9 194 10C178 11 176 17 162 16S146 7 130 9C120 10 120 25 110 25S100 10 86 10C70 10 68 19 52 18S38 8 24 9C12 10 10 15 0 9Z"/></svg>')+'")'}
var css=':root{--blue:#004E7A;--blue2:#0A6AA0;--navy:#0A2F4A;--red:#B3121F;--red2:#D0202C;--redd:#8E0D17;--soft:#FBF6EA;--soft2:#F4ECD8;--line:#EBDFC2;--bg:#FFFDF8}'
+'header>.wrap{z-index:2}header,header.sc{background:#FFFDF8;border-bottom:3px solid #BCC6D2}'
+'.hero{background:linear-gradient(180deg,#00395A 0%,#004E7A 100%);padding-top:100px;padding-bottom:110px}.hero #net,.hero .blob{display:none}'
+'.hero h1{color:#fff}.hero h1 .hl{color:#DCE3EB}.hero .eyebrow{color:#DCE3EB}.hero .eyebrow:before{background:#DCE3EB}'
+'.hero .rot{color:#E8F1EC}.hero .rot b{color:#DCE3EB}.hero p.sub{color:#E8F1EC}'
+'.hero .btn-red{border-color:#DCE3EB}.hero .btn-line{background:transparent;color:#fff;border-color:#fff}'
+''
+'.ticker{background:#B3121F;position:relative;padding:32px 0 20px}.ticker span:after{background:#DCE3EB}'
+'.ticker:before,footer:before{content:"";position:absolute;left:0;right:0;top:0;height:26px;background:'+snow('#FFFFFF')+' repeat-x;z-index:2;pointer-events:none}'
+'footer{position:relative;padding-top:50px}'
+'.stack .s{border-color:#BCC6D2}'
+'.xg{position:absolute;left:0;top:100%;width:100%;height:70px;pointer-events:none}'
+'.xg .lt{animation:tw 1.4s steps(2,end) infinite}.xg .lt:nth-of-type(even){animation-delay:-.7s}@keyframes tw{50%{opacity:.3}}'
+'.xt{display:block;width:250px;max-width:70%;margin:38px auto 0;position:relative}'
+'.xd{position:absolute;left:0;top:0;pointer-events:none}'
+'.xs{position:absolute;inset:0;pointer-events:none}.xs i{position:absolute;background:#fff;border-radius:50%;animation:tw 2.4s steps(2,end) infinite}'
+'#xsnow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:55}'
+'#xfire{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}';
var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
var seed=7;function R(){seed=(seed*16807)%2147483647;return seed/2147483647}
function bauble(x,y,r,c){var g=c==='#C8102E'?'xgr':'xgs';return '<rect x="'+(x-3)+'" y="'+(y-r-4)+'" width="6" height="6" fill="#BCC6D2"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+g+')"/><ellipse cx="'+(x-r*.36)+'" cy="'+(y-r*.4)+'" rx="'+r*.34+'" ry="'+r*.22+'" transform="rotate(-35 '+(x-r*.36)+' '+(y-r*.4)+')" fill="#fff"/><circle cx="'+(x+r*.42)+'" cy="'+(y+r*.42)+'" r="'+r*.12+'" fill="#fff" opacity=".85"/>'}
/* glossy finish for the hanging balls */
function gloss(id,c){return '<radialGradient id="'+id+'" cx=".35" cy=".3" r=".75">'+c.map(function(v){return '<stop offset="'+v[0]+'" stop-color="'+v[1]+'"/>'}).join('')+'</radialGradient>'}
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+gloss('xgr',[[0,'#FFD9DE'],[.22,'#FF4D62'],[.6,'#C8102E'],[.88,'#6A0512'],[1,'#B8283C']])+gloss('xgs',[[0,'#FFFFFF'],[.3,'#E8EDF3'],[.62,'#9AA7B6'],[.86,'#5F6B7A'],[1,'#D5DCE5']])+'</defs></svg>');
/* modern decorations: gold threads, glass ornaments, line snowflakes */
function flake(x,y,r,c,o){var g='<g transform="translate('+x+' '+y+')" stroke="'+c+'" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="'+o+'">';
 for(var i=0;i<6;i++)g+='<path transform="rotate('+i*60+')" d="M0 0V-'+r+'M0 -'+r*.55+'l'+r*.22+' -'+r*.22+'M0 -'+r*.55+'l-'+r*.22+' -'+r*.22+'"/>';return g+'</g>'}
function drop(x,len,r,type){var o='<path d="M'+x+' 0V'+len+'" stroke="#BCC6D2" stroke-width="1.2"/>';
 if(type===0)return o+bauble(x,len+r,r,'#C8102E');
 if(type===1)return o+bauble(x,len+r,r,'#BCC6D2');
 if(type===2)return o+flake(x,len+r,r+3,'#BCC6D2',1);
 return o+'<circle cx="'+x+'" cy="'+(len+r)+'" r="'+r+'" fill="none" stroke="#BCC6D2" stroke-width="2"/><circle cx="'+x+'" cy="'+(len+r)+'" r="'+r*.35+'" fill="#C8102E"/>'}
var h=document.querySelector('header');
if(h){var W=innerWidth,k=Math.max(7,Math.round(W/55)),g='';
 for(var i=0;i<k;i++)g+=drop((i+.5)*W/k,[14,30,8,22][i%4],[8,6,7,5][i%4],[0,2,1,3][i%4]);
 h.insertAdjacentHTML('beforeend','<svg class="xg" aria-hidden="true" viewBox="0 0 '+W+' 70">'+g+'</svg>')}
var hero=document.querySelector('.hero');
if(hero){var W3=innerWidth,d2='';
 [[.80,150,15,0],[.93,230,11,1],[.70,95,9,2],[.87,330,13,3]].forEach(function(v){d2+=drop(v[0]*W3,v[1]+(W3<700?0:40),v[2],v[3])});
 var H3=hero.offsetHeight;
 [[.9,.52,26],[.1,.93,20],[.72,.66,14],[.45,.07,10],[.95,.82,12]].forEach(function(v){d2+=flake(v[0]*W3,v[1]*H3,v[2],'#DCE3EB',.75)});
 hero.insertAdjacentHTML('afterbegin','<svg class="xd" aria-hidden="true" width="'+W3+'" height="'+H3+'">'+d2+'</svg>')}
/* stars */
if(hero){var st='<div class="xs" aria-hidden="true">';for(var i=0;i<55;i++){var z=1.5+R()*2;st+='<i style="left:'+R()*100+'%;top:'+R()*55+'%;width:'+z+'px;height:'+z+'px;animation-delay:-'+R()*2.4+'s"></i>'}hero.insertAdjacentHTML('afterbegin',st+'</div>')}
/* falling snow */
if(!still){var c=document.createElement('canvas');c.id='xsnow';document.body.appendChild(c);var q=c.getContext('2d'),F=[],w,ht;
 function size(){w=c.width=innerWidth;ht=c.height=innerHeight}size();addEventListener('resize',size);
 for(var f=0;f<Math.min(110,innerWidth/4);f++)F.push({x:Math.random()*w,y:Math.random()*ht,r:1+Math.random()*2.6,v:.4+Math.random()*.9,p:Math.random()*6});
 (function fall(){q.clearRect(0,0,w,ht);F.forEach(function(o){o.y+=o.v;o.x+=Math.sin(o.p+=.012)*.4;if(o.y>ht){o.y=-5;o.x=Math.random()*w}q.beginPath();q.arc(o.x,o.y,o.r,0,7);q.fillStyle='#fff';q.fill();q.strokeStyle='rgba(120,160,190,.55)';q.lineWidth=.7;q.stroke()});requestAnimationFrame(fall)})()}
/* New Year fireworks, from 26 Dec */
if(NY&&hero&&!still){var fc=document.createElement('canvas');fc.id='xfire';hero.insertBefore(fc,hero.firstChild);var x2=fc.getContext('2d'),B=[],T=0;
 (function boom(){if(!T){fc.width=hero.offsetWidth;fc.height=hero.offsetHeight}var W2=fc.width,H2=fc.height;
  if(T++%45===0){var cx=W2*(.15+Math.random()*.7),cy=60+Math.random()*H2*.35,col=['#DCE3EB','#FF6B6B','#7CF2A6','#9AD1FF'][(T/45|0)%4];B.push({x:cx,y:cy,c:col,a:0})}
  x2.clearRect(0,0,W2,H2);B=B.filter(function(o){o.a+=1;var r=90*(1-Math.pow(1-Math.min(1,o.a/70),3));x2.strokeStyle=o.c;x2.globalAlpha=Math.max(0,1-o.a/110);x2.lineWidth=2.5;
   for(var i=0;i<22;i++){var g2=i/22*6.283;x2.beginPath();x2.moveTo(o.x+Math.cos(g2)*r*.6,o.y+Math.sin(g2)*r*.6);x2.lineTo(o.x+Math.cos(g2)*r,o.y+Math.sin(g2)*r);x2.stroke()}x2.globalAlpha=1;return o.a<110});
  requestAnimationFrame(boom)})()}
})();
