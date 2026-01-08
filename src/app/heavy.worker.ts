/// <reference lib="webworker" />

addEventListener('message', ({ data }) => {
  const result = heavyComputation(data);
  postMessage(result);
});

function heavyComputation(input: number): number {
  let acc = 0;
  for (let i = 0; i < 50_000_000; i++) {
    acc += Math.cos(input + i);
  }
  return acc;
}