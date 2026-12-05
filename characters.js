// Add a private file-request URL here to enable the submission link.
const privateFileRequestUrl = '';

if (privateFileRequestUrl) {
  const uploadLink = document.querySelector('#upload-link');
  uploadLink.href = privateFileRequestUrl;
  uploadLink.hidden = false;
}
