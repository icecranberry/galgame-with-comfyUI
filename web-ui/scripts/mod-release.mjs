// Load before Vite and plugin-vue. Vue selects a compiler build on first
// import. Its development patch-flag comments change the approved bytes.
// Only the two release tools import this module, never the app or preview.
process.env.NODE_ENV = 'production';
