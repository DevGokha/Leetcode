export default {
  base: './',
  build: {
    assetsDir: '',
    rollupOptions: {
      input: 'dev.html',
      output: {entryFileNames: 'portfolio.js', assetFileNames: 'portfolio.[ext]'}
    }
  }
}
