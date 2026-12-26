import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.catalogPdfIsNative = Capacitor.isNativePlatform();

window.saveCatalogPdf = async function (blob) {
  if (!Capacitor.isNativePlatform()) {
    throw new Error('ميزة المشاركة متاحة داخل تطبيق أندرويد فقط.');
  }

  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }

  const saved = await Filesystem.writeFile({
    path: 'كتالوج_العطور.pdf',
    data: btoa(binary),
    directory: Directory.Cache,
    recursive: true
  });

  if (!saved || !saved.uri) {
    throw new Error('لم يتم إنشاء ملف PDF داخل الجهاز.');
  }

  await Share.share({
    title: 'كتالوج العطور',
    text: 'كتالوج العطور بصيغة PDF',
    url: saved.uri,
    dialogTitle: 'اختر حفظ الملف أو مشاركته'
  });

  return { uri: saved.uri, shared: true };
};
