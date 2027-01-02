import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const app = readFileSync(new URL('../package.json',import.meta.url),'utf8').includes('"test:extension"');
const groups=app ? [
 ['apps/chrome-extension/',{vite:'8.1.7'}],
 ['apps/chrome-extension-v2/',{vite:'8.1.7'}],
 ['apps/web/',{minimatch:'11.0.25','@isaacs/nonrecursive-glob-match':'1.1.11'}]
] : [['',{'js-yaml':'4.3.3',minimatch:'11.0.25',postcss:'8.5.23','@isaacs/nonrecursive-glob-match':'1.1.11'}]];
function passes(version,floor){
  if(!/^\d+\.\d+\.\d+$/.test(version))return false;
  const f=floor.split('.').map(Number);
  for(const [i,n] of version.split('.').map(Number).entries())if(n!==f[i])return n>f[i];
  return true;
}
test('regression floor rejects pre-fix and prerelease versions',()=>{
  assert.equal(passes('8.1.5','8.1.7'),false);
  assert.equal(passes('8.1.7-rc.1','8.1.7'),false);
  assert.ok(passes('8.1.7','8.1.7'));
});
for (const [folder,floors] of groups) test('check reported package versions in '+folder+'package-lock.json',()=>{
  const {packages}=JSON.parse(readFileSync(new URL('../'+folder+'package-lock.json',import.meta.url)));
  assert.ok(Object.keys(packages).length>1);
  const verified = new Set();
  for (const [path,entry] of Object.entries(packages)){
    for(const [pkg,min] of Object.entries(floors)){
      if(!('/'+path).endsWith('/node_modules/'+pkg))continue;
      // The GitHub advisory group addressed here targets minimatch 11, not ESLint's 3.x tree.
      if(pkg==='minimatch' && !entry.version.startsWith('11.'))continue;
      assert.ok(passes(entry.version,min),path+' requires '+min+' or newer');
      verified.add(pkg);
    }
  }
  for (const pkg of Object.keys(floors)) assert.ok(verified.has(pkg), `Expected dependency absent: ${pkg}; review advisory coverage before release`);
});
