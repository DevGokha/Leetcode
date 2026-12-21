import { createHash } from 'node:crypto'

export default {
  plugins: [{
    name: 'version-portfolio-assets',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, { bundle }) {
        for (const name of ['portfolio.js', 'portfolio.css']) {
          const file = bundle[name]
          const content = file.type === 'chunk' ? file.code : file.source
          const version = createHash('sha256').update(content).digest('hex').slice(0, 12)
          html = html.replace('./' + name + '"', './' + name + '?v=' + version + '"')
        }
        return html
      }
    }
  }],
  base: './',
  build: {
    assetsDir: '',
    rollupOptions: {
      input: 'dev.html',
      output: {entryFileNames: 'portfolio.js', assetFileNames: 'portfolio.[ext]'}
    }
  }
}
