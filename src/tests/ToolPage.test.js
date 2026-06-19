import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { FavouritesProvider } from '../context/FavouritesContext';
import { AuthProvider } from '../context/AuthContext';
import ToolsPage from '../pages/ToolsPage';
import { AI_TOOLS } from '../utils/aiTools';

// Test wrapper with all required providers + router
function Wrapper({ children }) {
  return (
    <MemoryRouter>
      <AuthProvider>
        <FavouritesProvider>
          {children}
        </FavouritesProvider>
      </AuthProvider>
    </MemoryRouter>
  );
}

// INTEGRATION TEST: ToolsPage — search + filter + cards working together
describe('ToolsPage Integration', () => {
  test('renders all tools on mount', () => {
    render(<ToolsPage />, { wrapper: Wrapper });
    expect(screen.getByText(/All AI Tools/i)).toBeInTheDocument();
    // Check a known tool is visible
    expect(screen.getByText('ChatGPT')).toBeInTheDocument();
  });

  test('filters tools by search query', () => {
    render(<ToolsPage />, { wrapper: Wrapper });
    const searchInput = screen.getByRole('textbox', { name: /search/i });
    fireEvent.change(searchInput, { target: { value: 'ChatGPT' } });
    expect(screen.getByText('ChatGPT')).toBeInTheDocument();
    // Other tools should not appear
    expect(screen.queryByText('Midjourney')).not.toBeInTheDocument();
  });

  test('shows "no tools found" for unmatched query', () => {
    render(<ToolsPage />, { wrapper: Wrapper });
    const searchInput = screen.getByRole('textbox', { name: /search/i });
    fireEvent.change(searchInput, { target: { value: 'xyznonexistent99999' } });
    expect(screen.getByText('No tools found')).toBeInTheDocument();
  });

  test('filters by category chip', () => {
    render(<ToolsPage />, { wrapper: Wrapper });
    const codingChip = screen.getByText('Coding');
    fireEvent.click(codingChip);
    // GitHub Copilot is in Coding category
    expect(screen.getByText('GitHub Copilot')).toBeInTheDocument();
  });

  test('shows tool count label', () => {
    render(<ToolsPage />, { wrapper: Wrapper });
    expect(screen.getByText(new RegExp(`Showing`))).toBeInTheDocument();
  });
});