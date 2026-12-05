
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createAppStore } from './app/store';
import App from './App';
import './styles.css';

async function bootstrap(): Promise<void> {
  const { worker } = await import('./mocks/browser');

  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  });

  const rootElement = document.getElementById('root');

  if (!rootElement) {
    throw new Error('No se encontró el elemento root');
  }

  createRoot(rootElement).render(
    <StrictMode>
      <Provider store={createAppStore()}>
        <App />
      </Provider>
    </StrictMode>,
  );
}

void bootstrap().catch((error: unknown) => {
  console.error('Error al iniciar la aplicación:', error);

  const rootElement = document.getElementById('root');

  if (rootElement) {
    rootElement.textContent =
      'No se pudo iniciar la aplicación.';
    rootElement.setAttribute('role', 'alert');
  }
});
