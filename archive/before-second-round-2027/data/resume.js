// The resume is one PDF, kept on Google Drive: replace the file there and this link stays the same.
// next.config.js sends the old /resume page here too.
const id = '1F5lB8PRJcaCCIswuf6FhhQbmYPLueXmE';
module.exports = { resumePdf: `https://drive.google.com/file/d/${id}/view?usp=sharing`, resumePdfDownload: `https://drive.google.com/uc?export=download&id=${id}` };
