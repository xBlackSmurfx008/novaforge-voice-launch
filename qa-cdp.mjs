import fs from 'node:fs';

const [url, output, width = '390', height = '844'] = process.argv.slice(2);
if (!url || !output) throw new Error('Usage: node qa-cdp.mjs URL OUTPUT [WIDTH HEIGHT]');
const tabs = await (await fetch('http://127.0.0.1:9225/json/list')).json();
const tab = tabs.find((item) => item.type === 'page');
if (!tab) throw new Error('No Chrome page target');
const socket = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
let nextId = 0;
const pending = new Map();
socket.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (!message.id) return;
  const request = pending.get(message.id);
  if (!request) return;
  pending.delete(message.id);
  message.error ? request.reject(new Error(message.error.message)) : request.resolve(message.result);
};
function call(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => { pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params })); });
}
await call('Page.enable');
await call('Runtime.enable');
await call('Emulation.setDeviceMetricsOverride', { width: Number(width), height: Number(height), deviceScaleFactor: 1, mobile: true });
await call('Page.navigate', { url });
await new Promise((resolve) => setTimeout(resolve, 800));
const metrics = await call('Runtime.evaluate', { expression: '({viewport: innerWidth, scroll: document.documentElement.scrollWidth, title: document.title})', returnByValue: true });
const shot = await call('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
fs.writeFileSync(output, Buffer.from(shot.data, 'base64'));
const checks = await call('Runtime.evaluate', { expression: `(() => {
  const disabled = [...document.querySelectorAll('[data-launch-link]')].every((node) => !node.hasAttribute('href') && node.getAttribute('aria-disabled') === 'true');
  const flow = document.querySelector('[data-demo="flow"]');
  flow?.click();
  const demo = document.querySelector('[data-demo-title]')?.textContent;
  const menu = document.querySelector('[data-nav-toggle]');
  menu?.click();
  return { disabled, demo, menuExpanded: menu?.getAttribute('aria-expanded') };
})()`, returnByValue: true });
console.log(JSON.stringify({ ...metrics.result.value, ...checks.result.value }));
socket.close();
