'use strict';
const app=document.getElementById('app'),clock=document.getElementById('clock'),back=document.getElementById('back');
const id=Number(new URLSearchParams(location.search).get('id'));
const key=i=>'commercial:diff:v1:'+i;
function done(i){try{return localStorage.getItem(key(i))==='perfect'}catch{return false}}
const groups=[[1,6,'微分の考え方'],[7,11,'導関数と接線'],[12,18,'増減表と極値'],[19,22,'方程式・不等式への応用']];
const pad=n=>String(n).padStart(2,'0');
const info='満点になると、学年・組・出席番号・提出コードで提出できます。同じ課題の加点は1回です。';
function list(){
 const n=lessons.filter((_,i)=>done(i+1)).length;
 app.innerHTML='<h1>微分の5分クイズ</h1><p>プリントの順に、1回3問。採点後に途中式を確認できます。</p><section><div class="row"><strong>満点をとった回</strong><b>'+n+' / '+lessons.length+'</b></div><div class="track"><div style="width:'+100*n/lessons.length+'%"></div></div><small>'+info+'</small></section>'+
 groups.map(([a,b,name])=>'<h2>'+name+'</h2><nav>'+lessons.slice(a-1,b).map(([page,title],j)=>{
 const i=a+j;
 return '<a class="tile" href="?id='+i+'"><div class="row"><b>'+pad(i)+'</b><small>PDF p.'+page+'</small></div><strong>'+title+'</strong>'+(done(i)?'<span class="ok">✓ 満点</span>':'<span class="num">挑戦する →</span>')+'</a>';
 }).join('')+'</nav>').join('');
}
function graph(letter){
 const f=x=>x**3-3*x*x+1;
 const fn={'図A':f,'図B':x=>-f(x),'図C':x=>f(x)+2,'図D':x=>-f(x)-2}[letter];
 let path='';
 for(let i=0;i<=240;i++){const x=i/40-2;path+=(i?'L':'M')+(66+30*x)+','+(90-16*fn(x))}
 return '<svg viewBox="0 0 196 180" aria-label="'+letter+'"><path d="M4 90H192M66 2V178M126 87V93M63 74H69M63 138H69" stroke="#56667a"/><g font-size="12" fill="#344864"><text x="53" y="104">0</text><text x="123" y="105">2</text><text x="54" y="73">1</text><text x="45" y="142">−3</text><text x="184" y="84">x</text><text x="72" y="13">y</text></g><path d="'+path+'" stroke="#185bc0" stroke-width="2.6" fill="none"/></svg>';
}
function shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
function matches(v,a){
 if(typeof a==='string')return v===a;
 const s=v.normalize('NFKC').trim().replace(/[−ー－]/g,'-');
 return /^[+-]?\d+(?:\.\d+)?$/.test(s)&&Number(s)===a;
}
// Columns alternate between intervals and points. Keep the same positions when grading.
// A cell can be [prompt, solution]. A dot marks an interval in the x row.
function variation(lesson,question,solved=false){
 const gap=value=>['□',value], point=(name,value)=>[name,value];
 const charts={
  12:[[ '⋯',point('a','3'),'⋯'],[gap('−'),'0',gap('＋')],[gap('↘'),gap('−5'),gap('↗')]],
  13:[['⋯',point('a','−2'),'⋯',point('b','2'),'⋯'],[gap('＋'),'0',gap('−'),'0',gap('＋')],[gap('↗'),point('f(a)','17'),gap('↘'),point('f(b)','−15'),gap('↗')]],
  15:[['⋯',point('a','0'),'⋯',point('b','2'),'⋯'],[gap('＋'),'0',gap('−'),'0',gap('＋')],[gap('↗'),point('f(a)','1'),gap('↘'),gap('−3'),gap('↗')]],
  16:[['⋯',point('a','−1'),'⋯',point('b','3'),'⋯'],['＋','0','−','0','＋'],['↗',gap('7'),'↘',gap('−25'),'↗']],
  17:[['⋯',point('a','−2'),'⋯','2','⋯'],[gap('＋'),gap('0'),'−',gap('0'),'＋'],[gap('↗'),point('f(a)','27'),'↘','−5','↗']],
  18:[['⋯','−2','⋯','0','⋯','2','⋯'],['−','0','＋','0','−','0','＋'],['↘','−13','↗','3','↘','−13','↗']],
  19:[['−2','⋯','−1','⋯','1','⋯','3'],['＋','＋','0','−','0','＋','＋'],['−2','↗','2','↘','−2','↗','18']],
  20:[['⋯','−1','⋯','1','⋯'],['＋','0','−','0','＋'],['↗','2','↘','−2','↗']],
  21:[['⋯','−1','⋯','1','⋯'],['＋','0','−','0','＋'],['↗',gap('3'),'↘',gap('−1'),'↗']],
  22:[['0','⋯',point('a','2'),'⋯'],['−','−','0','＋'],['16','↘',gap('0'),'↗']]
 };
 const separate=[
  [['⋯','−1','⋯'],['＋','0','−'],[gap('↗'),'f(−1)',gap('↘')]],
  [['⋯','2','⋯'],['＋','0','＋'],[gap('↗'),'f(2)',gap('↗')]],
  [['⋯','0','⋯','4','⋯'],['−','0','＋','0','−'],[gap('↘'),'f(0)',gap('↗'),'f(4)',gap('↘')]]
 ];
 let rows=lesson===14?separate[question]:charts[lesson];
 if(!rows)return '';
 // Don't give away the number of stationary points when it is itself a question.
 if(!solved&&lesson===18)rows=[['⋯','a','⋯'],[gap(''), '0', gap('')],[gap(''),'f(a)',gap('')]];
 if(!solved&&lesson===19)rows=[['−2','⋯','3'],['＋','符号と 0 の位置','＋'],[gap(''),'区間内の増減',gap('')]];
 const hints={
  12:'a は導関数が 0 になる x の値です。符号から増減を考えよう。',
  13:'a < b とします。上から順に、導関数が 0 になる x の値、符号、増減を考えよう。',
  14:'導関数が正なら ↗、負なら ↘。下の段に入る矢印を選ぼう。',
  15:'a < b とします。増減と極値を手がかりにグラフを選ぼう。',
  16:'a < b とします。増加から減少に変わる点と、その逆の点に注目しよう。',
  17:'x = 2 で極小になるとき、f′(2) の値を考えよう。',
  18:'これは f′(x) = 0 となる点 a の前後だけを表したものです。f′(x) = 0 の解をすべて求め、各区間の符号を調べよう。',
  19:'両端の間に f′(x) = 0 となる点を書き加え、関数値を比べよう。',
  20:'水平線 y = 0、y = −2、y = −4 とグラフの交点を考えよう。',
  21:'左辺を f(x) とし、極値と水平線 y = a の位置を比べよう。',
  22:'x ≧ 0 の範囲で F′(x) = 0 になる点を a とします。'
 };
 const labels=lesson===22?['x','F′(x)','F(x)']:['x','f′(x)','f(x)'];
 const cell=item=>{
  const variable=Array.isArray(item),v=variable?item[solved?1:0]:item;
  const cls=v==='↗'?'rise':v==='↘'?'fall':variable?(solved?'filled':'blank'):'';
  return '<td class="'+cls+'">'+(v==='□'?'<span aria-label="空欄">□</span>':v)+'</td>';
 };
 return '<div class="variation"><table><caption>'+(solved?'完成した増減表':lesson===18?'増減表の一部':'増減表')+'</caption><tbody>'+
 rows.map((r,i)=>'<tr><th scope="row">'+labels[i]+'</th>'+r.map(cell).join('')+'</tr>').join('')+
 '</tbody></table>'+(!solved?'<div class="hint">'+hints[lesson]+'</div>':'')+'</div>';
}

function quiz(){
 const [page,title,context,...qs]=lessons[id-1];
 back.href='./';back.textContent='← 微分の一覧';document.title=title+' | 微分';
 const heading='<small>微分　'+pad(id)+' / '+lessons.length+'　・　PDF p.'+page+'</small><h1>'+title+'</h1>';
 let timer;
 function ready(){
 clearInterval(timer);clock.className='';clock.textContent='05:00';
 app.innerHTML=heading+'<section><strong>3問 ・ 制限時間5分</strong><p>数値は半角・全角どちらでも入力できます。時間切れになると、そこまでの回答を自動採点します。</p><p><small>'+info+'</small></p><button class="primary" id="start">スタート</button></section>';
 document.getElementById('start').onclick=start;window.scrollTo(0,0);
 }
 function start(){
 const end=Date.now()+300000;
 app.innerHTML=heading+'<div id="result" role="status"></div><section>'+context+'<div id="common-chart">'+variation(id)+'</div></section><form>'+qs.map(([q,a,why,wrong],i)=>{
 const fig=a==='図A';
 const field=wrong?'<div class="choices '+(fig?'figs':'')+'">'+(fig?[a,...wrong]:shuffle([a,...wrong])).map(o=>'<label><input type="radio" name="q'+i+'" value="'+o+'">'+o+(fig?graph(o):'')+'</label>').join('')+'</div>':'<input type="text" autocomplete="off" maxlength="16" name="q'+i+'" aria-label="問'+(i+1)+'の答え" placeholder="数値を入力">';
 return '<article><b class="num">問 '+(i+1)+'</b><p>'+q+'</p>'+(id===14?variation(id,i):'')+field+'</article>';
 }).join('')+'<div class="row"><span id="progress">0 / 3問 回答</span><button class="primary" type="button" disabled id="grade">採点する</button></div></form>';
 const form=app.querySelector('form'),grade=document.getElementById('grade'),result=document.getElementById('result');
 let graded=false;
 form.onsubmit=e=>e.preventDefault();
 form.oninput=()=>{const n=[...new FormData(form).values()].filter(v=>v.trim()).length;document.getElementById('progress').textContent=n+' / 3問 回答';grade.disabled=n!==3};
 function finish(timeout){
 if(graded)return;graded=true;clearInterval(timer);
 const data=new FormData(form);let score=0;
 document.getElementById('common-chart').innerHTML=variation(id,undefined,true);
 if(id===14)form.querySelectorAll('.variation').forEach((el,i)=>{el.outerHTML=variation(id,i,true)});
 form.querySelectorAll('article').forEach((el,i)=>{
 const [,a,why]=qs[i],v=data.get('q'+i)||'',ok=matches(v,a);if(ok)score++;
 el.insertAdjacentHTML('beforeend','<div class="note"><b class="'+(ok?'ok':'bad')+'">'+(ok?'○ 正解':v.trim()?'× 不正解':'未回答')+'　答え　'+a+'</b><br>'+why+'</div>');
 });
 form.querySelectorAll('input').forEach(e=>e.disabled=true);grade.parentElement.remove();
 let msg='';
 if(score===3){try{localStorage.setItem(key(id),'perfect')}catch{msg='この端末では満点の記録を保存できません。'}}
 clock.textContent='採点済み';clock.className='';
 result.innerHTML='<section><p><strong>'+(timeout?'時間切れ　':'')+score+' / 3 問正解'+(score===3?'　満点！':'')+'</strong></p>'+msg+'<div class="row"><button type="button">もう一度</button>'+(id<lessons.length?'<a href="?id='+(id+1)+'">次の回へ →</a>':'<a href="./">一覧へ →</a>')+'</div></section>';
 const answers=qs.map(([,a],i)=>{const raw=data.get('q'+i)||'';return typeof a==='number'&&matches(raw,a)?String(Number(raw.normalize('NFKC').trim().replace(/[−ー－]/g,'-'))):raw});
 const transmit=()=>window.QuizSubmission.graded('diff-'+pad(id),score,qs.length,answers);
 if(window.QuizSubmission)transmit();else document.getElementById('submission-slot').textContent='提出受付を読み込めませんでした。再読み込みしてください。';
 if(score===3)result.insertAdjacentHTML('beforeend','<p><a href="#submission-slot">提出状況を確認する ↓</a></p>');
 result.querySelector('button').onclick=()=>location.reload();result.scrollIntoView();
 }
 function tick(){const t=Math.max(0,Math.ceil((end-Date.now())/1000));clock.textContent=pad(Math.floor(t/60))+':'+pad(t%60);clock.className=t<=30?'warn':'';if(!t)finish(true)}
 grade.onclick=()=>finish(Date.now()>=end);timer=setInterval(tick,250);tick();
 }
 ready();
}
if(Number.isInteger(id)&&lessons[id-1])quiz();else list();
