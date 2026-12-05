// Add a private file-request URL here to enable the submission link.
const privateFileRequestUrl = '';

if (privateFileRequestUrl) {
  const uploadLink = document.querySelector('#upload-link');
  uploadLink.href = privateFileRequestUrl;
  uploadLink.hidden = false;
}

async function showAvailableSheets() {
  const sheetLinks = [...document.querySelectorAll('[data-sheet]')];
  const available = await Promise.all(sheetLinks.map(async (link) => {
    const path = `characters/${link.dataset.sheet}.pdf`;
    try {
      const response = await fetch(path, { method: 'HEAD' });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) {
        return false;
      }
      link.href = path;
      link.download = '';
      link.hidden = false;
      return true;
    } catch {
      return false;
    }
  }));

  if (available.every(Boolean)) {
    document.querySelector('#sheet-note').hidden = true;
  } else if (available.some(Boolean)) {
    document.querySelector('#sheet-note').textContent = 'More character sheets will appear here as they’re added.';
  }
}

showAvailableSheets();
