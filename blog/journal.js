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
 main.innerHTML='<article>'+back+'<div class="kicker">Research plan</div><h1>Roadmap</h1><p class="intro">When does a compiler turn a loop into SIMD instructions? I’m using a masked comparison to study the generated code, measure performance and verify that the result stays the same.</p>'+[
 ['Checked','Establish a scalar reference','Define the two counts on synthetic inputs. Include the case where the mask excludes every position.','iris'],
 ['Checked','Confirm that GCC vectorized the loop','GCC 14.2 reported 16-byte vectors on x86-64. Both builds passed 3,075 checks. Timing is still open.','vectorization'],
 ['Next','Inspect what Clang generates','Build the same C++ loop with vectorization enabled and disabled. Save the compiler remarks, LLVM IR and assembly. Identify how the sum is reduced and how leftover elements are handled.'],
 ['Planned','Measure the speedup, if any','Benchmark scalar, auto-vectorized and packed-bit implementations. Time only the comparison. Report median time per element, compiler flags and CPU model for sizes around vector boundaries and beyond cache capacity.'],
 ['Planned','Explain a missed optimization','Find a loop that Clang leaves scalar. Reduce it to a small example and use compiler diagnostics to explain whether the obstacle is correctness or estimated cost.'],
 ['Planned','Implement an LLVM analysis pass','Report loop reductions and possible dependencies. Add regression tests for loops with independent iterations and loops that depend on the previous result.'],
 ['Planned','Synthesize and check a rewrite','Search a small set of equivalent reduction expressions. Use Z3 to check fixed-width candidates, then benchmark the generated code against the original.'],
 ['Longer term','Prove the reduction rule in Lean','Show that adding the counts of two chunks gives the counts of their concatenation. Document the bounds needed for fixed-width counters.']].map(([stage,title,desc,link])=>'<section class="milestone"><div class="step">'+stage+'</div><h2>'+title+'</h2><p>'+desc+(link?' <a href="#'+link+'">Read entry →</a>':'')+'</p></section>').join('')+'</article>'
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
