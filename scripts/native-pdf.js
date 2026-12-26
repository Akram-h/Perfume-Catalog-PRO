import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.saveCatalogPdf = async function (blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  const base64 = btoa(binary);
  const saved = await Filesystem.writeFile({
    path: 'كتالوج_العطور.pdf',
    data: base64,
    directory: Directory.Cache,
    recursive: true
  });
  await Share.share({
    title: 'كتالوج العطور',
    text: 'ملف كتالوج العطور PDF',
    url: saved.uri,
    dialogTitle: 'حفظ أو مشاركة كتالوج العطور'
  });
  return saved;
};
