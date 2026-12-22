import { render, screen } from '@testing-library/react';
import { ModalSection } from '../src/components/modals/ModalSection';

describe('ModalSection', () => {
  it('renders the modal section with the correct title and content', () => {
    render(<ModalSection code ="test" label ="Test Label" >Test content</ModalSection>);

    const heading = screen.getByRole('heading', {name: 'Test Label'});
    expect(heading).toHaveTextContent('// test');
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });
});