import React from "react";
import Document, { Head, Html, Main, NextScript } from "next/document";
import {
  DocumentHeadTags,
  documentGetInitialProps,
} from '@mui/material-nextjs/v15-pagesRouter';
import {
  augmentDocumentWithEmotionCache_mui,
  augmentDocumentWithEmotionCache_tss
} from "./_app";
const crypto = require('crypto');

// Construye CSP usando el nonce. Evitamos inline sin nonce.
function generateCSP(nonce) {
  const isProd = process.env.NODE_ENV === 'production';
  const scriptSrc = [
    `'self'`,
    `'nonce-${nonce}'`,
    `'strict-dynamic'`,
    `blob:`,
    `data:`,
    `https://www.gstatic.com`,
    `https://apis.google.com`,
    `https://accounts.google.com`,
    `https://www.googletagmanager.com`,
    `https://appleid.cdn-apple.com`,
  ];
  // En desarrollo Next/React Refresh necesita eval
  if (!isProd) {
    scriptSrc.push(`'unsafe-eval'`);
  }

  // Construir style-src con URLs del backend
  const styleSrc = [
    `'self'`,
    `'unsafe-inline'`,
    `https://fonts.googleapis.com`,
    `https://maxcdn.bootstrapcdn.com`,
    `https://cdnjs.cloudflare.com`,
    `https://www.googletagmanager.com`,
    `https://accounts.google.com`,
  ];
 
  return [

    // Scripts: permitimos scripts con nonce y orígenes externos que usás
    // 'strict-dynamic' autoriza a que scripts con nonce carguen otros scripts.
    `script-src ${scriptSrc.join(' ')}`,
    `script-src-elem 'self' 'nonce-${nonce}' https://www.gstatic.com https://apis.google.com https://accounts.google.com https://www.googletagmanager.com https://appleid.cdn-apple.com`,

    // Si usás iframes de Google/GTM (noscript)
    `frame-src 'self' https://www.googletagmanager.com https://accounts.google.com https://*.gstatic.com`,

    // Styles y fonts (MUI + Google Fonts + Backend CSS)
    `style-src ${styleSrc.join(' ')}`,
    `font-src 'self' https://fonts.gstatic.com https://maxcdn.bootstrapcdn.com https://fonts.googleapis.com https://cdnjs.cloudflare.com`,
  ].join("; ");
};

class MyDocument extends Document {

  static async getInitialProps(ctx) {
    const nonce = crypto.randomBytes(16).toString("base64");

    const initialProps = await documentGetInitialProps(ctx);

    if (ctx.res) {
      ctx.res.setHeader("Content-Security-Policy", generateCSP(nonce));
    }

    const locale = ctx.locale || 'es';
    
    return { ...initialProps, nonce, locale };
  };

  render() {
    const { nonce, locale } = this.props;
    return (
      <Html lang={locale || 'es'}>
        <Head>
          <DocumentHeadTags {...this.props} />

          <meta charSet="utf-8" />
          <meta name="theme-color" content="#000000" />
       
          <link
            href="https://fonts.googleapis.com/icon?family=Material+Icons"
            rel="stylesheet"
          />

          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"
          />

        </Head>
        <body>
          <Main />
          <NextScript nonce={nonce} />
        </body>
      </Html>
    );
  }
}

augmentDocumentWithEmotionCache_mui(MyDocument);
augmentDocumentWithEmotionCache_tss(MyDocument);

export default MyDocument;
