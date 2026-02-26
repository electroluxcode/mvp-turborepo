const { i18n } = require('./next-i18next.config');
const path = require("path");

// HSTS (prod/https)
const HSTS = 'max-age=31536000; includeSubDomains; preload';

module.exports = {
  poweredByHeader: false,
  i18n,
  async headers() {
    return [
      {
        source: "/(.*)", // Apply to all routes
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Strict-Transport-Security', value: HSTS },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
          { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' }
        ],
      },
    ];
  },
  eslint: {
    ignoreDuringBuilds: true
  }
};