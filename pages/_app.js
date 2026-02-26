import React from "react";
import { appWithTranslation } from 'next-i18next';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { enUS, esES, ptBR } from '@mui/material/locale';
import { useRouter } from "next/router";
import { AppCacheProvider } from '@mui/material-nextjs/v15-pagesRouter';
import { createEmotionSsrAdvancedApproach } from "tss-react/next/pagesDir";
import { TssCacheProvider } from "tss-react";

const {
  augmentDocumentWithEmotionCache: augmentDocumentWithEmotionCache_mui,
  withAppEmotionCache: withAppEmotionCache_mui
} = createEmotionSsrAdvancedApproach({ "key": "mui", "prepend": true });

export { augmentDocumentWithEmotionCache_mui };

const {
  augmentDocumentWithEmotionCache: augmentDocumentWithEmotionCache_tss,
  withAppEmotionCache: withAppEmotionCache_tss
} = createEmotionSsrAdvancedApproach({ "key": "tss" }, TssCacheProvider);

export { augmentDocumentWithEmotionCache_tss };

const baseConfig = {
  typography: {
    fontFamily: ['Arial', 'sans-serif'].join(','),
  },
};


const themeEs = createTheme(baseConfig, esES);
const themeEn = createTheme(baseConfig, enUS);
const themePt = createTheme(baseConfig, ptBR);

const MyApp = (props) => {

  const { Component, pageProps, host } = props;
  const router = useRouter();
  const { locale } = router;


  const getTheme = () => {
    switch (locale) {
      case 'es':
        return themeEs
      case 'en':
        return themeEn
      case 'pt':
        return themePt
      default:
        return themeEn
    }
  }

  const Layout = Component.layout || (({ children }) => <>{children}</>);


  return (
    <AppCacheProvider {...props}>
      <ThemeProvider theme={getTheme()}>
          <React.Fragment>
            <Layout requiredOperation={Component.requiredOperation}>
              <Component {...pageProps} />
            </Layout>
          </React.Fragment>
      </ThemeProvider>
    </AppCacheProvider>
  );
}

export default withAppEmotionCache_mui(withAppEmotionCache_tss(appWithTranslation(MyApp)));
