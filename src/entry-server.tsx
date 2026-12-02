import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PERSPECTIVE_ROUTES } from './routes';

export { PERSPECTIVE_ROUTES };

export function renderRouteMarkup(routePath: string): string {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <App initialPath={routePath} />
      </ErrorBoundary>
    </StrictMode>
  );
}
