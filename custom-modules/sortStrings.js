module.exports = (arr) =>
  arr.sort((a, b) =>
    a.replace(/\s/g, '').localeCompare(b.replace(/\s/g, ''))
  );
