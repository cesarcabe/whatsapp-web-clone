import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Whatsapp', () => {
  render(<App />);
  const linkElement = screen.getByText(/Whatsapp/i);
  expect(linkElement).toBeInTheDocument();
});
