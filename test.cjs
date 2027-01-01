const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const source = html.split('<script>')[1].split('</script>')[0];
new Function(source);
const code = source.slice(source.indexOf('data=['),source.indexOf('const learned=') ) + source.slice(source.indexOf('function build('),source.indexOf('function line('));
require('node:vm').runInNewContext('const '+code+`
for (lang of ['en','uk']) for(l=0;l<100;l++){
  build();
  for(const w of list) assert.ok(meaning(w).split(' — ')[1].length);
  const actual=paths.map(path=>path.map(i=>grid[i]).join('')).sort();
  assert.equal(actual.join('|'),list.slice().sort().join('|'),lang+' level '+(l+1));
  assert.equal(grid.length,n*n);
  for(const path of paths) for(let i=1;i<path.length;i++){
    const a=path[i-1], b=path[i];
    assert.equal(Math.max(Math.abs(a%n-b%n),Math.abs(Math.floor(a/n)-Math.floor(b/n))),1);
  }
}`,{assert:require('node:assert/strict')});
console.log('Passed 200 boards');
