let prev = { rx: 0, tx: 0, time: Date.now() };

const calculateSpeed = (rx, tx) => {
  const now = Date.now();
  const diff = (now - prev.time) / 1000;

  const download = (rx - prev.rx) / diff;
  const upload = (tx - prev.tx) / diff;

  prev = { rx, tx, time: now };

  return { download, upload };
};

module.exports = calculateSpeed;