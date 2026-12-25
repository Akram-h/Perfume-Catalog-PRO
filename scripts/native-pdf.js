import { Filesystem, Directory } from '@capacitor/filesystem';

window.saveCatalogPdf = async function (blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  const base64 = btoa(binary);
  return Filesystem.writeFile({
    path: 'كتالوج_العطور.pdf',
    data: base64,
    directory: Directory.Documents,
    recursive: true
  });
};
