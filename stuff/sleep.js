function realTimeSleep(ms) {
  return new Promise((resolve) => {
    const start = performance.now();
    setTimeout(() => {
      const actualDelay = performance.now() - start;
      resolve(actualDelay);
    }, ms);
  });
}

