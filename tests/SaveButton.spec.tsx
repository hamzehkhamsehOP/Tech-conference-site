import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SaveButton } from '../src/components/SaveButton';
import { savedScheduleService } from '../src/services/savedScheduleService';

describe('SaveButton', () => {
  beforeEach(() => {
    savedScheduleService.clear();
  });

  it('adds and removes a session from the schedule', async () => {
    const user = userEvent.setup();
    render(<SaveButton sessionId="session-1" sessionTitle="practicing Jest" />);

    const saveButton = screen.getByRole('button', {
      name: 'Save “practicing Jest” to My Schedule',
    });
    expect(saveButton).toHaveAttribute('aria-pressed', 'false');

    await user.click(saveButton);

    const removeButton = screen.getByRole('button', {
      name: 'Remove “practicing Jest” from My Schedule',
    });
    expect(removeButton).toHaveAttribute('aria-pressed', 'true');
    expect(removeButton).toHaveTextContent('Saved');

    await user.click(removeButton);

    expect(screen.getByRole('button', {
      name: 'Save “practicing Jest” to My Schedule',
    })).toHaveAttribute('aria-pressed', 'false');
  });
});
