
import type { ReactElement } from 'react';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { createAppStore } from '../app/store';
import type { AppStore } from '../app/store';

export function renderWithProviders(
  ui: ReactElement,
  store: AppStore = createAppStore(),
) {
  const user = userEvent.setup();

  return {
    ...render(
      <Provider store={store}>
        {ui}
      </Provider>,
    ),
    store,
    user,
  };
}
