const os = require('os');

const getInfo = () => ({
  platform: os.platform(),
  freeMem: os.freemem(),
  homeDir: os.homedir(),
  hostname: os.hostname(),
  network: os.networkInterfaces()
});

const checkMemory = () => os.freemem() > 4 * 1024 ** 3;

const secureInfo = (mode) => mode === 'admin' ? getInfo() : 'Access denied';

module.exports = { getInfo, checkMemory, secureInfo };
