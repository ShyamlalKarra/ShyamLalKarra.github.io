const main=document.querySelector('main');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const svg=(w,h,s,cls='thumb')=>'<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
function iris(){
 let seed=42;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 const traces=seq(2,side=>'<g transform="scale('+(side?-1:1)+' 1)">'+seq(13,i=>{
 const y=(i-6)*11,k=i%3,dy=(i-6)*7,j=121+k*16,x=212+(i*17+side*13)%32,c=i%5===1?'#e35329':'#225359';
 return '<path d="M75 '+y+'H'+j+'l'+Math.abs(dy)+' '+dy+'H'+x+'" stroke="'+c+'" stroke-width="1.3" fill="none"/><circle cx="'+x+'" cy="'+(y+dy)+'" r="3" fill="'+(k?'#faf9f4':c)+'" stroke="'+c+'" stroke-width="1.4"/>';
 })+'</g>');
 return svg(510,310,'<defs><pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#b9c9c4"/></pattern></defs><rect x="20" y="12" width="480" height="286" fill="url(#grid)"/><g transform="translate(255 155)">'+traces+
 '<circle r="144" fill="none" stroke="#71938c" stroke-dasharray="2 5"/><circle r="129" fill="#faf9f4" stroke="#284b4b"/>'+
 seq(120,i=>'<path transform="rotate('+i*3+')" d="M0 -123v'+(i%5?4:9)+'" stroke="'+(i%5?'#91a7a1':'#163f42')+'" stroke-width="1.6"/>')+
 '<circle r="109" fill="#174849"/>'+seq(320,i=>{let a=41+rnd()*16,b=80+rnd()*28;return '<path d="M0 '+a.toFixed(1)+'L'+(rnd()*6-3).toFixed(1)+' 70L0 '+b.toFixed(1)+'" transform="rotate('+(i*1.125)+')" stroke="'+['#aad2bd','#519989','#082d36','#f6e8bd','#ec652a','#78b2a1'][Math.floor(rnd()*6)]+'" stroke-width="'+(.4+rnd()*1.9).toFixed(1)+'" fill="none"/>'})+
 seq(4,k=>seq(45,i=>'<circle r="'+(66+12*k)+'" fill="none" stroke="'+(rnd()<.7?'#0c3236':'#f6edd5')+'" stroke-width="'+(rnd()*5+1).toFixed(1)+'" stroke-dasharray="'+(rnd()*9+2).toFixed(1)+' 900" transform="rotate('+i*8+')"/>'))+
 '<circle r="44" fill="#faf9f4"/><circle r="40" fill="#102c31"/><circle r="10" fill="#ff7240"/><circle r="4" fill="#ffdfaa"/><path d="M-174 -106h14m-7 -7v14M160 106h14m-7 -7v14" stroke="#ba411f" stroke-width="2"/></g>','art')
}
function thumb(slug){
 if(slug==='vectorization')return svg(210,128,'<rect width="210" height="128" fill="#dbe8ed"/>'+seq(4,i=>'<g transform="translate('+(36+i*40)+' 0)" stroke="#214c60" stroke-width="2"><path fill="none" d="M0 32V66L'+(60-i*40)+' 92"/><rect x="-13" y="21" width="26" height="22" rx="4" fill="'+(i===1?'#f67645':'#fffaf1')+'"/><circle cy="62" r="5" fill="#34667a"/></g>')+'<rect x="81" y="89" width="30" height="18" rx="4" fill="#214c60"/>');
 const irisPost=slug==='iris',proof=slug==='synthesis';
 let v='<rect width="210" height="128" fill="'+(irisPost?'#d8e9df':proof?'#e4e3f1':'#f6e2ce')+'"/>';
 if(irisPost)v+=seq(16,i=>'<path d="M'+(22+i*11)+' 28v72" stroke="#2d6661" stroke-dasharray="2 3" opacity=".3"/>')+seq(7,j=>seq(16,i=>'<rect x="'+(19+i*11)+'" y="'+(26+j*11)+'" width="8" height="8" rx="1" fill="'+((i+j*3)%11===6?'#e56538':((i*i+7*j+3*i*j)%13<6?'#225458':'#fffdf4'))+'"/>'));
 else if(proof)v+='<g stroke="#53497e" fill="none" stroke-width="2"><path d="M40 95L105 33L170 95M40 95H170M78 95L105 33L132 95"/>'+[40,78,132,170].map(x=>'<circle cx="'+x+'" cy="95" r="7" fill="#faf9f4"/>').join('')+'<circle cx="105" cy="33" r="10" fill="#766ca3"/></g>';
 else v+='<g stroke="#69391f" stroke-width="2" fill="none"><path d="M22 40H62M22 90H62M35 40V78H62M35 90V52H62M96 46H119V58H142M96 84H119V72H142M172 65H193"/><path d="M54 31Q68 46 54 61 M60 31Q74 46 60 61Q86 61 96 46Q86 31 60 31Z" fill="#fff9ee"/><path d="M60 69H81A15 15 0 0 1 81 99H60Z" fill="#f57b44"/><path d="M133 50Q147 65 133 80M139 50Q153 65 139 80Q165 80 175 65Q165 50 139 50Z" fill="#fff9ee"/><circle cx="35" cy="40" r="2"/><circle cx="35" cy="90" r="2"/></g>';
 return svg(210,128,v)
}
let posts=[],topic='All';
const date=s=>new Date(s+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const meta=p=>'<div class="meta"><strong>'+esc(p.topic)+'</strong><time>'+date(p.date)+'</time></div>';
const back='<a class="back" href="#journal">← All entries</a>';
const inline=s=>esc(s).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>').replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g,'<a href="$2">$1 ↗</a>');
function body(s){return s.split(/^`{3}[^\n]*$/m).map((part,i)=>i%2?'<pre><code>'+esc(part.trim())+'</code></pre>':part.trim().split(/\n\s*\n/).map(x=>x.startsWith('### ')?'<h2>'+esc(x.slice(4))+'</h2>':x==='[demo]'?'<div class="lab"></div>':x?'<p>'+inline(x)+'</p>':'').join('')).join('')}
function lab(slug){
 let el=document.querySelector('.lab');if(!el)return;
 const iris=slug==='iris';
 const rows=iris?{A:[1,0,1,1,0,1,0,1],B:[1,0,1,0,0,1,1,1],Mask:Array(8).fill(1)}:{a:[1],b:[0],c:[1]};
 function paint(){
 el.innerHTML='<b>'+(iris?'Try a masked comparison':'Try the carry rule')+'</b><p>'+(iris?'Toggle any bit. A mask bit of 0 excludes that position.':'Toggle the inputs. The bit c is the incoming carry.')+'</p>'+Object.entries(rows).map(([k,a])=>'<div class="bits"><span>'+k+'</span>'+a.map((v,i)=>'<button data-row="'+k+'" data-i="'+i+'" aria-label="'+k+' bit '+(i+1)+'" aria-pressed="'+!!v+'">'+v+'</button>').join('')+'</div>').join('')+'<output aria-live="polite"></output>';
 let out=el.querySelector('output');
 if(iris){let n=rows.Mask.reduce((a,b)=>a+b),d=rows.Mask.reduce((a,b,i)=>a+b*(rows.A[i]^rows.B[i]),0);out.textContent=n?'Distance = '+d+' / '+n+' = '+(d/n).toFixed(3):'Undefined · no comparable bits'}
 else{let [a,b,c]=Object.values(rows).flat();out.textContent='Sum '+(a^b^c)+'  ·  Two-AND carry '+((a&b)^((a^b)&c))+'  ·  One-AND carry '+(c^((a^c)&(b^c)))}
 }
 el.onclick=e=>{let b=e.target.closest('button');if(!b)return;let {row,i}=b.dataset;rows[row][i]^=1;paint();el.querySelector('[data-row="'+row+'"][data-i="'+i+'"]').focus({preventScroll:true})};paint()
}
function entries(){
 document.querySelectorAll('.tags button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===topic));
 document.querySelector('#posts').innerHTML=posts.filter(p=>topic==='All'||p.topic===topic).map(p=>'<a class="entry" href="#'+p.slug+'">'+thumb(p.slug)+'<div>'+meta(p)+'<h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p></div><span class="arrow">→</span></a>').join('')
}
function render(){
 let page=location.hash.slice(1)||'journal',p=posts.find(x=>x.slug===page),special=['about','roadmap'].includes(page);
 document.querySelectorAll('.navlinks a').forEach(a=>{if(a.hash==='#'+(special?page:'journal'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(p){
 let next=posts[(posts.indexOf(p)+1)%posts.length];
 main.innerHTML='<article>'+back+meta(p)+'<h1>'+esc(p.title)+'</h1><p class="intro">'+esc(p.summary)+'</p>'+body(p.content)+'<div class="end"><a href="#'+next.slug+'">Read next · '+esc(next.title)+' →</a></div></article>';lab(page)
 }else if(page==='roadmap'){
 playRoadmap(back);
 }else if(page==='about'){
 main.innerHTML='<article>'+back+'<div class="kicker">About this journal</div><h1>Shyam Lal Karra</h1><p class="intro">I study formal verification of timed and concurrent systems. Here I’m exploring how to synthesise programs with guarantees about their behaviour.</p><h2>What I’m working on</h2><p>I’m studying how C++ compilers turn loops into SIMD instructions. I compare the generated code, measure its performance and check whether each transformation preserves the result.</p><p>I use this journal to record working examples, failed experiments and open questions. The first case study uses synthetic bit strings inspired by iris matching. This site collects no biometric inputs.</p><p><a href="#roadmap">Research roadmap →</a> &nbsp; <a href="https://github.com/ShyamlalKarra">GitHub profile ↗</a></p></article>'
 }else{
 main.innerHTML='<section class="hero"><div><div class="kicker">Research journal</div><h1>Synthesis Notes<span>.</span></h1><p>My experiments with vectorizing compilers, program synthesis and verification.</p></div>'+iris()+'</section><div class="bar"><h2>Journal entries</h2><div class="tags" role="group" aria-label="Filter by topic">'+['All',...new Set(posts.map(p=>p.topic))].map(t=>'<button>'+esc(t)+'</button>').join('')+'</div></div><section id="posts" aria-live="polite"></section>';
 document.querySelector('.tags').onclick=e=>{if(e.target.tagName==='BUTTON'){topic=e.target.textContent;entries()}};entries()
 }
 document.title=main.querySelector('h1').textContent+' · '+(p?'Synthesis Notes':'Shyam Lal Karra');window.scrollTo(0,0)
}
fetch('notes.md',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error();return r.text()}).then(s=>{
 posts=s.replace(/\r/g,'').split(/^## /m).slice(1).map(block=>{let [title,info,...lines]=block.trim().split('\n'),[date,topic,slug]=info.split('|').map(v=>v.trim());if(!/^[a-z0-9-]+$/.test(slug))return null;let [summary,...rest]=lines.join('\n').trim().split(/\n\s*\n/);return {title,date,topic,slug,summary,content:rest.join('\n\n')}}).filter(Boolean);
 if(!posts.length)throw Error();window.addEventListener('hashchange',render);render()
}).catch(()=>{main.innerHTML='<p>Unable to load posts. <a href="notes.md">Read the Markdown journal →</a></p>'})


function playRoadmap(back){
 const worlds=['Read the mask','Pack the bits','Race the compiler','Build a circuit','Teach the optimizer','Prove the win'];
 // Each round contains a puzzle, its options, the winning index and a worked solution.
 const rounds=[
 ['Hide a mismatch','Tap one mask bit to hide a disagreement. Leave seven positions visible.','Hide either position 4 or 7. A zero in the mask tells the loop to skip that column.'],
 ['Read the scoreboard','What pair does this mask produce? Count visible differences first, then all visible positions.',['2, 7','1, 7','1, 8'],1,'Position 4 is hidden. Only position 7 differs among the seven visible bits.'],
 ['Make the distance grow','Hide one position so the distance rises above 2/8. Keep seven visible.','Hide a matching position. Both differences remain, so the distance rises to 2/7.'],
 ['The empty mask','Every position is hidden. What should the program report?',['A perfect match','Eight disagreements','Counts (0, 0), distance undefined'],2,'There is no evidence to compare. Keep both counts and skip division when valid is zero.'],
 ['Find the differences','XOR outputs 1 where two bits differ. Which string is A XOR B, before masking?',['00010010','00000010','11101101'],0,'Positions 4 and 7 differ. XOR marks both, including the hidden one.'],
 ['Apply the mask','AND keeps a 1 only when both inputs are 1. Compute 00010010 AND 11101111.',['00010010','00010000','00000010'],2,'The mask clears position 4. Counting the remaining ones is called popcount.'],
 ['Fill a machine word','One uint64_t packs 64 bits. How many words store 130 positions per input?',['2','3','130'],1,'Two full words hold 128 positions. The last word has two real bits and 62 padding bits.'],
 ['The padding trap','Real bits occupy the lowest two positions of the final word. Which mask prevents dirty padding from changing either count?',['mask & 3','mask | 3','mask & 2'],0,'Binary 11 keeps both real positions. Apply this mask to the denominator as well as the mismatch count.'],
 ['Run in parallel','A SIMD instruction works on several lanes at once. Each position uses one byte. How many positions fit in a 16-byte vector?',['128','8','16'],2,'This loop uses one byte per bit. A packed representation would fit 128 bits in those same bytes.'],
 ['Catch the tail','Process 35 bytes in complete groups of 16, then finish one byte at a time. How many single-byte steps remain?',['2','3','0'],1,'Two vectors cover 32 bytes. A scalar tail handles positions 33 through 35.'],
 ['Read an LLVM loop','Which loop has a dependency on the previous output that blocks a simple independent SIMD map?',['y[i] = a[i] ^ b[i]','y[i] = y[i-1] ^ a[i]','y[i] = a[i] & m[i]'],1,'Assume separate arrays and i ≥ 1. In the middle loop each result feeds the next iteration. A prefix algorithm could still parallelize it.'],
 ['Challenge the speed claim','GCC reports vectorization. Two builds each pass 3,075 comparisons against a reference. What speedup is established?',['None established yet','16×','3,075×'],0,'The checks compare output pairs on example inputs. To measure speed, time identical workloads, consume the output and compare medians.'],
 ['Wire an EMP circuit','In a plaintext Boolean circuit, charge one point per AND and zero per XOR. How much does (a XOR b) AND m cost per bit?',['0','2','1'],2,'One AND gates the mismatch. This score omits the later counting circuit and says nothing about CPU time.'],
 ['Carry a bit','A full adder carries 1 if at least two of a, b and c are 1. For (1, 0, 1), what are (sum bit, carry)?',['1, 0','0, 1','1, 1'],1,'The total is two, written 10 in binary. The low bit is the sum and the high bit is the carry.'],
 ['Find the cheaper carry','Which formula gives the majority bit with just one AND? Try splitting on c = 0 and c = 1.',['c XOR ((a XOR c) AND (b XOR c))','a XOR b XOR c','(a AND b) XOR c'],0,'When c is zero the formula gives a AND b. When c is one it gives a OR b. Both cases match majority.'],
 ['Cut the last wire','A 16-bit ripple adder uses one AND per carry. If only the low 16 sum bits matter, how many carry gates are needed in this design?',['16','14','15'],2,'The last carry leaves the word. Dropping it is valid for addition modulo 2¹⁶, but would lose an overflow flag.'],
 ['Generate candidates','A tiny synthesizer tries x OP y. Each operand is chosen independently from a, b, m. OP is AND or XOR. How many ordered expressions exist before pruning?',['12','18','6'],1,'Three choices for x times three for y times two operators gives 18.'],
 ['Shrink the search','Both operators commute. Merge x OP y with y OP x but keep equal operands. How many expressions remain?',['12','9','6'],0,'For each operator keep aa, ab, am, bb, bm and mm. This removes six duplicates in total.'],
 ['Use equality saturation','An e-graph stores equivalent expressions together. Which rewrite can join (a XOR b) AND m for all bit strings?',['(a AND m) XOR b','(a XOR m) AND b','(a AND m) XOR (b AND m)'],2,'Masking distributes over XOR. An extractor can choose the form with fewer ANDs, or reuse masked values already available.'],
 ['Break a bad rewrite','Find (a, b, m) where (a XOR b) AND m differs from (a AND m) XOR b.',['1, 0, 0','0, 1, 0','1, 1, 1'],1,'With m = 0 the original gives zero. The candidate leaks the unmasked b into the result. Add this input to the next synthesis round.'],
 ['Ask Z3','For two modeled 8-bit functions F and G, Z3 reports UNSAT for F(x) ≠ G(x). What follows?',['They agree on every modeled 8-bit input','They agree at every width','G is faster'],0,'No counterexample exists in that model. Larger widths and execution costs require separate arguments.'],
 ['Overflow ambush','A SIMD lane accumulates ones in an unsigned 8-bit counter without widening. What is the first number of ones that wraps it to zero?',['255','257','256'],2,'An 8-bit lane stores 0 through 255. Widen or combine partial counts before wraparound.'],
 ['Choose a Lean lemma','Let C count differences and valid positions using natural numbers. Which identity lets you prove a split loop correct for any two chunks u and v?',['C(u ++ v) = max(C(u), C(v))','C(u ++ v) = C(u) + C(v) componentwise','Average the two distances'],1,'Induct on u. The empty chunk adds (0, 0). Each new position adds its own pair. Machine counters also need a bound.'],
 ['Beat the baseline','Two chunks return (0, 3) and (1, 4). A fast candidate averages their distances and returns 1/8. What should your optimizer do?',['Reject it and keep this counterexample','Accept it if faster','Round both to zero'],0,'Adding counts gives (1, 7), so the distance is 1/7. Only candidates that preserve both counts enter the timing contest.']
 ];
 const labs=[
 ['iris','Try the interactive iris example. Predict both counts before changing the mask.'],
 ['vectorization','Write a packed C++ version with std::popcount. Test lengths 0, 1, 63, 64 and 65 with nonzero padding.'],
 ['vectorization','Build iris.cpp with Clang at -O3 with and without -fno-vectorize -fno-slp-vectorize. Inspect -Rpass=loop-vectorize, LLVM IR and assembly. Compare an explicit SIMD version. Write an LLVM pass that distinguishes a reduction from a recurrence.'],
 ['adder','Build both carry formulas in plaintext EMP. Enumerate all eight input triples and record AND counts.'],
 ['synthesis','Generate the 18 expressions, group them by truth table and extract the cheapest. Add nested terms and compare with an e-graph.'],
 ['vectorization','Check a fixed-width rewrite with Z3. Prove the chunk lemma in Lean. Benchmark surviving kernels on identical data and record CPU, flags, median time per bit and packing cost.']
 ];
 const key='synthesis.mask.v1', A='10110101', B='10100111';
 let done=0,local=true;
 try{const n=Number(localStorage.getItem(key));if(Number.isInteger(n)&&n>=0&&n<=rounds.length)done=n}catch{local=false}
 let i=Math.min(done,rounds.length-1);
 function show(){
 const w=Math.floor(i/4),r=rounds[i],interactive=r.length===3;
 let mask=(i===3?'00000000':interactive?'11111111':'11101111').split('');
 main.innerHTML=`<article id="quest">${back}<div class="kicker">Roadmap · Verified program synthesis</div>
 <h1>Beat the compiler</h1>
 <p>Can you make an iris comparison faster and still get every answer right? Start with eight synthetic bits. Play one round a day or keep going.</p>
 <div class="score"><strong>${done*25} XP</strong><progress max="24" value="${done}"></progress>${done}/24</div>
 <section class="arena"><div class="kicker">Level ${w+1} · ${worlds[w]} · ${i%4===3?'Boss round':'Round '+(i%4+1)}</div>
 <h2 tabindex="-1">${r[0]}</h2>${i<4?'<small>A and B are bit strings. A mask of 1 keeps a column. A zero hides it. Count a difference only when A and B disagree in a visible column.</small>':''}
 <p>${r[1]}</p><div id="board"></div>
 <div id="choices">${interactive?'<button>Check mask</button>':r[2].map((x,j)=>'<button data-answer="'+j+'">'+esc(x)+'</button>').join('')}</div>
 <div role="status" id="result"></div><button id="next" hidden>Next round →</button></section>
 <small>${local?'Progress stays in this browser.':'Progress lasts for this visit.'} Earn 25 XP once per round. Retry freely.</small>
 <h2>Level map</h2>${worlds.map((title,j)=>`<details ${j===w?'open':''}><summary>${j+1}. ${title} · ${Math.max(0,Math.min(4,done-4*j))}/4</summary>
 ${rounds.slice(j*4,j*4+4).map(([name],k)=>`<button data-round="${j*4+k}" ${j*4+k>done?'disabled':''}>${j*4+k<done?'✓ ':''}${k===3?'Boss · ':''}${name}</button>`).join('')}
 <p><strong>Optional lab</strong> · ${labs[j][1]} <a href="#${labs[j][0]}">Read the journal →</a></p></details>`).join('')}</article>`;
 const q=main.querySelector('#quest'),board=q.querySelector('#board'),result=q.querySelector('#result'),next=q.querySelector('#next');
 function draw(){
 board.innerHTML=[['A',A],['B',B],['Mask',mask]].map(([label,bits])=>'<b>'+label+'</b>'+Array.from(bits,(bit,k)=>label==='Mask'&&interactive?`<button aria-label="Position ${k+1}" aria-pressed="${bit==='1'}" data-bit="${k}">${bit}</button>`:`<span class="${mask[k]==='0'?'off':A[k]!==B[k]?'diff':''}">${bit}</span>`).join('')).join('');
 }
 if(i<6)draw();
 board.onclick=e=>{const k=e.target.dataset.bit;if(k==null||!next.hidden)return;mask[k]=mask[k]==='1'?'0':'1';draw();board.querySelector('[data-bit="'+k+'"]').focus();result.textContent=''};
 q.querySelector('#choices').onclick=e=>{
 if(e.target.tagName!=='BUTTON'||!next.hidden)return;
 const valid=mask.filter(x=>x==='1').length,diff=mask.filter((x,k)=>x==='1'&&A[k]!==B[k]).length;
 const ok=interactive?valid===7&&diff===(i===0?1:2):Number(e.target.dataset.answer)===r[3];
 if(!ok){result.textContent=interactive?'You have '+diff+' differences and '+valid+' visible positions. '+(valid!==7?'Hide exactly one column.':i===0?'Try hiding a column where A and B differ.':'Try hiding a column where A and B agree.'):'Try again. '+r[4];return}
 const fresh=i===done;
 if(fresh){done++;try{localStorage.setItem(key,String(done))}catch{q.querySelector('.arena + small').textContent='Progress lasts for this visit.'}}
 q.querySelector('.score').innerHTML='<strong>'+done*25+' XP</strong><progress max="24" value="'+done+'"></progress>'+done+'/24';
 result.textContent=(fresh?'+25 XP · ':'Correct · ')+(interactive?r[2]:r[4])+(i===23?' All six levels cleared. Try the lab below.':'');
 q.querySelectorAll('#choices button,#board button').forEach(b=>b.disabled=true);
 next.hidden=false;if(i===23)next.textContent='Replay from round one';
 const summary=q.querySelectorAll('summary')[w];summary.textContent=summary.textContent.replace(/\d\/4$/,Math.min(4,done-4*w)+'/4');
 const current=q.querySelector('[data-round="'+i+'"]');if(fresh)current.textContent='✓ '+current.textContent;
 const unlock=q.querySelector('[data-round="'+done+'"]');if(unlock)unlock.disabled=false;
 };
 function go(n){i=n;show();main.querySelector('.arena h2').focus({preventScroll:true});main.querySelector('.arena').scrollIntoView({block:'start'})}
 next.onclick=()=>go((i+1)%rounds.length);
 q.querySelectorAll('[data-round]').forEach(b=>b.onclick=()=>go(Number(b.dataset.round)));
 }
 show();
}
