import { useMemo } from 'react';
import { HassConnect } from '@hakit/core';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { StyleSheetManager, ThemeProvider } from 'styled-components';

import theme from './themes/default.theme';
import GlobalStyle from './globalStyle';
import { DashboardProvider } from './config/DashboardProvider';
import Dashboard from './components/dashboard/Dashboard';
import { useModeState } from './panel/mode';
import { Suspense } from 'react';
import { lazyWithRetry } from './lazyWithRetry';
import Splash from './components/base/splash/Splash';
import TooltipLayer from './components/base/tooltip/TooltipLayer';
import IconSetLoader from './components/base/icon/IconSetLoader';
import ErrorBoundary from './components/base/errorBoundary/ErrorBoundary';

export interface AppProps {
  hassUrl: string;
  /** Dev only. Inside Home Assistant the page's own connection is used. */
  hassToken?: string;
  /** Running as Home Assistant's panel, sharing its connection. */
  embedded: boolean;
  /** Where styles are written: inside our shadow root, beside the app. */
  styleTarget: HTMLElement;
}

// The editor is admin-only and large: fetched the first time its panel is
// opened, never by a wall tablet.
const EditorPage = lazyWithRetry(() => import('./components/editor/EditorPage'));

const Content: React.FC = () => {
  const { mode } = useModeState();
  if (mode === 'editor') {
    return (
      // No reload by itself here: somebody editing would lose their changes.
      <ErrorBoundary key='editor' autoReload={false}>
        <Suspense fallback={<Splash />}>
          <EditorPage />
        </Suspense>
      </ErrorBoundary>
    );
  }
  return (
    <ErrorBoundary key='dashboard' autoReload>
      <DashboardProvider>
        <Dashboard />
      </DashboardProvider>
    </ErrorBoundary>
  );
};

const App: React.FC<AppProps> = ({ hassUrl, hassToken, embedded, styleTarget }) => {
  // ha-component-kit draws its own error and login screens with emotion,
  // which writes to document.head by default -- outside our shadow root,
  // where none of it applies. Pointed here, and non-speedy for the same
  // reason as styled-components below.
  const emotionCache = useMemo(() => createCache({ key: 'bwd', container: styleTarget, speedy: false }), [styleTarget]);

  return (
    // disableCSSOMInjection: rules go in as text, so they survive the
    // container being moved to the next panel element (see panel/mount).
    <StyleSheetManager target={styleTarget} disableCSSOMInjection>
      <CacheProvider value={emotionCache}>
        <ThemeProvider theme={theme}>
          <GlobalStyle />
          <TooltipLayer />
          <HassConnect
            hassUrl={hassUrl}
            hassToken={hassToken}
            loading={<Splash />}
            wrapperProps={{ className: 'bwd-connect' }}
            options={{
              // Embedded, the connection is Home Assistant's own, and Home
              // Assistant already suspends it when the page is hidden. Doing
              // it a second time from here would suspend the whole frontend
              // on our schedule instead of its own.
              handleResumeOptions: { suspendWhenHidden: !embedded },
            }}
          >
            {/* Inside Home Assistant its own page; on the dev server the instance's address. */}
            <IconSetLoader base={embedded ? window.location.origin : hassUrl} />
            <Content />
          </HassConnect>
        </ThemeProvider>
      </CacheProvider>
    </StyleSheetManager>
  );
};

export default App;
