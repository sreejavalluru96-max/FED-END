import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchBar from '../components/SearchBar';

// UNIT TEST 1: SearchBar controlled component
describe('SearchBar', () => {
  test('renders with placeholder text', () => {
    render(<SearchBar onSearch={() => {}} placeholder="Search tools..." />);
    expect(screen.getByPlaceholderText('Search tools...')).toBeInTheDocument();
  });

  test('calls onSearch with user input (controlled component)', () => {
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'ChatGPT' } });
    expect(onSearch).toHaveBeenCalledWith('ChatGPT');
  });

  test('shows clear button when input has value', () => {
    render(<SearchBar onSearch={() => {}} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test' } });
    expect(screen.getByLabelText('Clear search')).toBeInTheDocument();
  });

  test('clears input when clear button is clicked', () => {
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'test' } });
    fireEvent.click(screen.getByLabelText('Clear search'));
    expect(input.value).toBe('');
    expect(onSearch).toHaveBeenLastCalledWith('');
  });
});

// UNIT TEST 2: ScoreBar presenter component
import ScoreBar from '../components/ScoreBar';

describe('ScoreBar', () => {
  test('renders label and value correctly', () => {
    render(<ScoreBar label="Accuracy" value={8.5} />);
    expect(screen.getByText('Accuracy')).toBeInTheDocument();
    expect(screen.getByText('8.5/10')).toBeInTheDocument();
  });

  test('renders with custom max value', () => {
    render(<ScoreBar label="Speed" value={7} max={10} />);
    expect(screen.getByText('7/10')).toBeInTheDocument();
  });
});