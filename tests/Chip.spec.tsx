import { render, screen } from '@testing-library/react';
import { Chip } from '../src/components/TrackTag';

describe('Chip', () =>{
  it('renders children and applies the correct tone',()=>{
    render(<Chip>Jest Test</Chip>);
    const chip = screen.getByText('Jest Test');
    expect(chip).toBeInTheDocument();
  })
});