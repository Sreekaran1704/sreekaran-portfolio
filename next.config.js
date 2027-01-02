const { resumePdf } = require('./data/resume');
const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

module.exports = (phase) => ({
  // Keep production build checks from overwriting the running dev server.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  reactStrictMode: true,
  // Its badge sits on top of the phone menu while developing.
  devIndicators: false,
  // The empty package-lock.json one folder up is not this app's workspace root.
  turbopack: { root: __dirname },
  images: { formats: ['image/avif', 'image/webp'] },
  experimental: { agentUpgrade: 'security' },
  async redirects() {
    return [{ source: '/resume', destination: resumePdf, permanent: false },
      // Share pictures were .png until January 2027; links shared before then still ask for those.
      { source: '/og-image.png', destination: '/og/home.jpg', permanent: false },
      { source: '/og/:name.png', destination: '/og/:name.jpg', permanent: false }, ...['nothing-x-one-handed-redesign', 'connect-head-sony-ult-wear'].map((project) => ({
      source: `/projects/${project}/try`,
      destination: `/projects/${project}#demo`,
      permanent: false,
    })), ...Object.entries({
      'fanhouse-membership-analysis': ['data-story', 'technical', 'full-study'],
      'nothing-x-one-handed-redesign': ['all-screens'],
      'loan-default-forecasting': ['desk-story'],
    }).flatMap(([project, pages]) => pages.map((page) => ({
      source: `/projects/${project}/${page}`,
      destination: `/projects/${project}/long-version`,
      permanent: false,
    }))), ...['about', 'projects', 'experience', 'articles', 'skills', 'contact'].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: false,
    }))];
  },
});
