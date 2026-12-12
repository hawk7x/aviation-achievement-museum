/* Outside Claude there is no hosted database: the app falls back to browser storage.
   This supplies the one missing service, file downloads. */
window.claude={use:async name=>name!=='downloads'?null:{save:async({filename,data})=>{
  const a=document.createElement('a');a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));a.download=filename;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);}}};
