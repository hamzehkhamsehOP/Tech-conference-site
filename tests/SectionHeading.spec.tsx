import { render, screen } from '@testing-library/react';
import { SectionHeading } from '../src/components/SectionHeading';

describe('SectionHeading', () => {
  it('renders the code and label correctly', () => {
    render(<SectionHeading code="test-code" label="Test Label" />);
    const heading = screen.getByText('// test-code');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveAttribute('aria-label', 'Test Label');
  });
  })