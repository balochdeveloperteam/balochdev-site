export const acceptedFiles = '.pdf,.jpg,.jpeg,.png,.webp,.txt,.md,.markdown,.csv,.json,.html,.htm,.css,.js,.jsx,.ts,.tsx,.mjs,.cjs,.xml,.yml,.yaml,.log,.sql,.tsv';

export async function readLeadFiles(input, existing = []) {
  const files = Array.from(input).filter(file => file?.name);
  const all = [...existing, ...files];
  if (all.length > 3 || all.reduce((n,f)=>n+f.size,0) > 3000000) throw Error('Attach up to 3 files, 3 MB total.');
  return Promise.all(files.map(async file => {
    const ext = file.name.match(/\.[^.]+$/)?.[0].toLowerCase();
    if (!file.size || !acceptedFiles.split(',').includes(ext)) throw Error('Choose a non-empty PDF, image or text file.');
    const base64 = await new Promise((resolve,reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = () => reject(Error('Could not read the file. Please choose another.'));
      reader.readAsDataURL(file);
    });
    return {name:file.name, base64, type:file.type, size:file.size, id:crypto.randomUUID(),
      excerpt: /\.(pdf|jpe?g|png|webp)$/i.test(file.name)
        ? '[File sent to the team. Only the filename is available to AI.]'
        : (await file.slice(0,20000).text()).slice(0,2200)};
  }));
}

export const filePayload = files => files.map(({name,base64})=>({name,base64}));

export default function LeadAttachments() {
  return (
    <label style={{display:'grid',gap:8,fontSize:'0.92rem',minWidth:0}}>
      Attach files (optional)
      <input type="file" name="attachments" multiple accept={acceptedFiles} style={{width:'100%',minWidth:0}} />
      <small>Up to 3 PDFs, images or text files, 3 MB total. Your message and files go to our team by email and private Telegram. Please leave out passwords and sensitive data.</small>
    </label>
  );
}
