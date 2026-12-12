const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),nm=p=>path.join(root,'node_modules',p),out=path.join(root,'dist');
fs.rmSync(out,{recursive:true,force:true});fs.cpSync(path.join(root,'src'),out,{recursive:true});fs.mkdirSync(out+'/vendor/fonts',{recursive:true});
for(const f of ['pdfjs-dist/build/pdf.min.js','pdfjs-dist/build/pdf.worker.min.js','jszip/dist/jszip.min.js','docx-preview/dist/docx-preview.min.js','mammoth/mammoth.browser.min.js','pdfmake/build/pdfmake.min.js','pdfmake/build/vfs_fonts.js'])fs.copyFileSync(nm(f),out+'/vendor/'+path.basename(f));
let css='';for(const [fam,w] of [['barlow',400],['barlow',600],['barlow-condensed',500],['barlow-condensed',700]]){css+=fs.readFileSync(nm(`@fontsource/${fam}/${w}.css`),'utf8').replace(/\.\/files\//g,'fonts/');
 for(const f of fs.readdirSync(nm(`@fontsource/${fam}/files`)))if(f.includes(`-${w}-normal`))fs.copyFileSync(nm(`@fontsource/${fam}/files/${f}`),out+'/vendor/fonts/'+f)}
fs.writeFileSync(out+'/vendor/fonts.css',css);console.log('Built dist/');
