import {test} from 'node:test'
import assert from 'node:assert/strict'
import {problems,divide,feedback,same,recover,why,reasons} from './math.mjs'

test('each prediction has exactly one defensible answer',()=>{
  assert.deepEqual(problems.map(p=>p.correct),[[5,6],[3,4],[5,6],[13,20],[5,8]])
  problems.forEach((p,i)=>{
    assert.equal(p.options.filter(f=>same(f,p.correct)).length,1)
    assert.ok(reasons[i][why[i]])
    assert.ok(p.correct[0]<=p.correct[1])
    for(const o of p.options)assert.match(feedback(p,o),new RegExp(o.join('/')))
  })
  assert.match(feedback(problems[0],[2,5]),/smaller/)
})
test('all 115 settings preserve the two lengths, and joining requires whole pieces',()=>{
  for(const p of problems)for(let n=2;n<=24;n++){
    const v=divide(p,n)
    assert.equal(v.match,n%p.units===0)
    assert.ok(Math.abs(v.x/n-p.x[0]/p.x[1])<1e-12)
    assert.ok(Math.abs(v.y/n-p.y[0]/p.y[1])<1e-12)
    if(v.match)assert.ok(same([v.total,n],p.correct))
  }
  for(const v of [0,25,1,2.1,NaN,'4'])assert.throws(()=>divide(problems[1],v))
})
test('recovery is restricted to the valid, contiguous lesson prefix',()=>{
 const row={answer:0,parts:6,explanations:2,tries:3}
 assert.deepEqual(recover([row,row]),[row])
 assert.deepEqual(recover([{...row,parts:4}]),[])
 assert.deepEqual(recover([null]),[])
 assert.deepEqual(recover({}),[])
})
