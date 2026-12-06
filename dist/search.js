function matchesKeyword(text, query) {
  const compact = String(text).normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  return String(query).normalize('NFKC').toLowerCase().trim().split(/\s+/).every(word => compact.includes(word));
}
