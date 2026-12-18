
(()=> {
 const $=id=>document.getElementById(id);
 const basic=$('basic-run');if(basic)basic.addEventListener('click',()=>{const a=Number($('basic-a').value),b=Number($('basic-b').value),op=$('basic-op').value;let r,symbol;({add:()=>{r=a+b;symbol='+'},sub:()=>{r=a-b;symbol='−'},mul:()=>{r=a*b;symbol='×'},div:()=>{if(b===0){$('basic-result').textContent='Cannot divide by zero';$('basic-steps').textContent='Enter a non-zero second number.';return}r=a/b;symbol='÷'}}[op])();$('basic-result').textContent=Number.isFinite(r)?Number(r.toPrecision(12)).toLocaleString('en-US'):'Invalid result';$('basic-steps').textContent=`${a} ${symbol} ${b} = ${r}`});
 const sci=$('sci-run');if(sci)sci.addEventListener('click',()=>{
  const source=$('sci-expression').value.trim();let tokens=[],i=0;
  try{
   if(!source)throw Error('Enter a mathematical expression.');
   while(i<source.length){const rest=source.slice(i);if(/^\s+/.test(rest)){i+=rest.match(/^\s+/)[0].length;continue}
    const num=rest.match(/^(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);if(num){tokens.push({t:'n',v:Number(num[0])});i+=num[0].length;continue}
    const id=rest.match(/^[a-z]+/i);if(id){tokens.push({t:'id',v:id[0].toLowerCase()});i+=id[0].length;continue}
    if('+-*/^(),'.includes(source[i])){tokens.push({t:source[i],v:source[i]});i++;continue}
    throw Error('Unsupported character: '+source[i]);
   }
   let pos=0;const peek=()=>tokens[pos]?.t;const take=t=>{if(peek()!==t)throw Error('Expected '+t);return tokens[pos++]};
   function expr(){let v=term();while(peek()==='+'||peek()==='-'){const op=tokens[pos++].t,r=term();v=op==='+'?v+r:v-r}return v}
   function term(){let v=power();while(peek()==='*'||peek()==='/'){const op=tokens[pos++].t,r=power();if(op==='/'&&r===0)throw Error('Cannot divide by zero.');v=op==='*'?v*r:v/r}return v}
   function power(){let v=unary();if(peek()==='^'){take('^');v=Math.pow(v,power())}return v}
   function unary(){if(peek()==='+'){take('+');return unary()}if(peek()==='-'){take('-');return -unary()}return primary()}
   function primary(){if(peek()==='n')return tokens[pos++].v;if(peek()==='('){take('(');const v=expr();take(')');return v}
    if(peek()==='id'){const name=tokens[pos++].v;if(name==='pi')return Math.PI;if(name==='e')return Math.E;
     if(!['sqrt','sin','cos','tan','log','ln','abs'].includes(name))throw Error('Unknown constant or function: '+name);
     take('(');const x=expr();take(')');if(name==='sqrt'&&x<0)throw Error('Square root requires a non-negative value.');if(name==='log'&&x<=0||name==='ln'&&x<=0)throw Error('Logarithms require a positive value.');
     const fn={sqrt:Math.sqrt,sin:v=>Math.sin(v*Math.PI/180),cos:v=>Math.cos(v*Math.PI/180),tan:v=>Math.tan(v*Math.PI/180),log:Math.log10,ln:Math.log,abs:Math.abs};return fn[name](x)
    }throw Error('Expected a number, constant, function or parenthesis.');
   }
   const value=expr();if(pos!==tokens.length)throw Error('Unexpected token: '+tokens[pos].v);if(!Number.isFinite(value))throw Error('Expression does not produce a finite number.');
   $('sci-result').textContent=Number(value.toPrecision(12)).toLocaleString('en-US');$('sci-error').textContent='';
  }catch(e){$('sci-result').textContent='—';$('sci-error').textContent=e.message||'Could not evaluate this expression.'}
 });
 const love=$('love-run');if(love)love.addEventListener('click',()=>{const a=$('love-a').value.trim(),b=$('love-b').value.trim();if(!a||!b){$('love-result').textContent='Enter both names';return}let seed=0;for(const ch of (a.toLowerCase()+'|'+b.toLowerCase()).split(''))seed=(seed*31+ch.charCodeAt(0))>>>0;seed=(seed^(seed>>>16))*0x45d9f3b;seed=(seed^(seed>>>16))>>>0;const score=seed%101;$('love-result').textContent=score+'%';$('love-note').textContent='A playful name-based number generated for entertainment only. It is not a scientific assessment of a relationship.'});
 const age=$('age-run');if(age)age.addEventListener('click',()=>{const a=$('age-a').value,b=$('age-b').value;if(!a||!b){$('age-result').textContent='Choose both dates';return}let x=new Date(a+'T12:00:00Z'),y=new Date(b+'T12:00:00Z');if(isNaN(x)||isNaN(y))return;if(x>y)[x,y]=[y,x];let years=y.getUTCFullYear()-x.getUTCFullYear(),months=y.getUTCMonth()-x.getUTCMonth(),days=y.getUTCDate()-x.getUTCDate();if(days<0){months--;const prev=new Date(Date.UTC(y.getUTCFullYear(),y.getUTCMonth(),0));days+=prev.getUTCDate()}if(months<0){years--;months+=12}$('age-result').textContent=`${years} years, ${months} months, ${days} days`;$('age-detail').textContent=`Elapsed time: ${Math.floor((y-x)/86400000).toLocaleString('en-US')} days.`});
})();
