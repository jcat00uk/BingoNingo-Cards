// The one-page host guide, guide/host-guide.pdf (made by project-notes/comic/host-guide/build.mjs). It ships inside the
// Full app, so it needs no internet. Browser: the link opens it. Android app: a WebView can't show a PDF, so it
// opens in the phone's PDF app (PdfOpenPlugin.java), or the share sheet when the phone has none.
window.shareHostGuide = async function () {
  const { Filesystem, Share, PdfOpen } = window.Capacitor.Plugins, name = 'BingoNingo-host-guide.pdf';
  const res = await fetch('guide/host-guide.pdf');
  if (!res.ok) throw new Error('host guide: ' + res.status);
  const blob = await res.blob();
  const data = await new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(r.result.split(',')[1]);
    r.onerror = no;
    r.readAsDataURL(blob);
  });
  await Filesystem.writeFile({ path: name, data, directory: 'CACHE' });
  const seen = await PdfOpen.open({ name }).catch(() => null);
  if (seen && seen.opened) return;
  const file = await Filesystem.getUri({ path: name, directory: 'CACHE' });
  try {
    await Share.share({ title: 'BingoNingo host guide', url: file.uri, dialogTitle: 'Print or save the host guide' });
  } catch (err) {
    // Backing out of the share sheet is not an error
    if (!/cancel/i.test((err && err.message) || '')) throw err;
  }
};
window.wireHostGuide = function (link) {
  if (!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform())) return;
  const text = link.textContent;
  let busy = false;
  link.addEventListener('click', async e => {
    e.preventDefault();
    if (busy) return;
    busy = true;
    link.textContent = text;
    try { await window.shareHostGuide(); } catch (err) { link.textContent = 'Couldn\'t open it. Try again'; }
    busy = false;
  });
};
