const raw=[[1,2,1,3],[1,4,1,2],[2,3,1,6],[1,4,2,5],[3,8,1,4]]
const gcd=(a,b)=>b?gcd(b,a%b):a
export function lesson([a,b,c,d],i){
  const units=b*d/gcd(b,d)
  const correct=[a*units/b+c*units/d,units]
  const options=[[a+c,b+d],correct,[a+c,b*d]]
  return {x:[a,b],y:[c,d],units,correct,options:options.map((_,j)=>options[([0,2,1,1,0][i]+j)%3])}
}
export const problems=raw.map(lesson)
export const same=([a,b],[c,d])=>a*d===b*c
export function divide({x:[a,b],y:[c,d]},n){
  if(!Number.isInteger(n)||n<2||n>24)throw RangeError('Use 2 to 24 pieces')
  const x=n*a/b,y=n*c/d
  return {x,y,match:Number.isInteger(x)&&Number.isInteger(y),total:x+y}
}
export function feedback(problem,guess){
  const [m,n]=guess
  const fraction=m+'/'+n
  const match=same(guess,problem.correct)
  if(match)return fraction+' is your prediction. Can you prove it with equal pieces?'
  const [a,b]=problem.x,[c,d]=problem.y
  if(m*b<=a*n)return fraction+(m*b===a*n?' only covers ':' is smaller than ')+a+'/'+b+'. Adding '+c+'/'+d+' must increase it.'
  if(m*d<=c*n)return fraction+(m*d===c*n?' only covers ':' is smaller than ')+c+'/'+d+'. Adding '+a+'/'+b+' must increase it.'
  return 'Test '+fraction+'. What size is each of the pieces you counted?'
}
export const reasons=[
  ['The shaded parts share a color.','Each small piece covers the same length.','Both strips need the same amount shaded.'],
  ['Split each half into two quarters.','Stretch each quarter into a half.','Add the denominators to make sixths.'],
  ['Two thirds is two sixths.','Sixths and thirds have the same length.','Each third contains two sixths.'],
  ['Adding 4 and 5 gives the new piece size.','Twentieths divide quarters and fifths exactly.','Only the first strip needs to line up.'],
  ['A quarter has the length of two eighths.','The top numbers are always added first.','Eight pieces and four pieces make twelfths.']
]
export const why=[1,0,2,1,0]
export function recover(items){
 if(!Array.isArray(items))return []
 const okay=[]
 for(const entry of items.slice(0,problems.length)){
   if(!entry||!Number.isInteger(entry.answer)||entry.answer<0||entry.answer>2||!Number.isInteger(entry.tries)||entry.tries<1||!Number.isInteger(entry.explanations)||entry.explanations<1||!Number.isInteger(entry.parts)||entry.parts<2||entry.parts>24||!divide(problems[okay.length],entry.parts).match)break
   okay.push(entry)
 }
 return okay
}
