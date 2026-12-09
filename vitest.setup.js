// Node.js ships a global `localStorage` that is undefined unless the
// `--localstorage-file` flag is provided. Vitest's jsdom environment skips
// globals that Node already defines, so jsdom's working implementation never
// reaches the test context. Recover the jsdom window and expose its Storage.
const defaultView = Object.getOwnPropertyDescriptor(Document.prototype, 'defaultView');
const jsdomWindow = defaultView.get.call(document);

globalThis.localStorage = jsdomWindow.localStorage;
