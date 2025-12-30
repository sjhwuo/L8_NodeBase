const https = require('https');

module.exports = (url) =>
  new Promise(resolve => {
    https.get(url, res => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () =>
        resolve({ data: JSON.parse(body), isLoading: false, error: null })
      );
    }).on('error', e =>
      resolve({ data: [], isLoading: false, error: e })
    );
  });
