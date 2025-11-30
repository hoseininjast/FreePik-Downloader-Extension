import { defineManifest } from '@crxjs/vite-plugin'
import packageData from '../package.json'

const isDev = process.env.NODE_ENV == 'development'

export default defineManifest({
  name: `${packageData.displayName || packageData.name}${isDev ? ` ➡️ Dev` : ''}`,
  description: packageData.description,
  version: packageData.version,
  manifest_version: 3,
  icons: {
    16: 'img/16x16.png',
    32: 'img/32x32.png',
    48: 'img/48x48.png',
    128: 'img/128x128.png',
  },
  background: {
    service_worker: 'src/background/index.js',
    type: 'module',
  },
  content_scripts: [
    {
      matches: ['http://www.freepik.com/*', 'https://www.freepik.com/*' ,'https://freepik.com/*' ],
      js: ['src/contentScript/index.js'],
    },
  ],
  web_accessible_resources: [
    {
      resources: ['img/16x16.png', 'img/32x32.png', 'img/48x48.png', 'img/128x128.png'],
      matches: [],
    },
  ],
  permissions: ['storage' , 'activeTab' , 'tabs'],

})
