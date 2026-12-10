import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('creates and updates student details including roll ID and department', () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText('Student name'), {
    target: { value: 'Asha Kumar' }
  });
  fireEvent.change(screen.getByLabelText('Student roll ID'), {
    target: { value: '24CS101' }
  });
  fireEvent.change(screen.getByLabelText('Department'), {
    target: { value: 'Computer Science' }
  });
  fireEvent.change(screen.getByLabelText('Student email ID'), {
    target: { value: 'asha@example.com' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Add student' }));

  expect(screen.getByText('24CS101')).toBeInTheDocument();
  expect(screen.getByText('Computer Science')).toBeInTheDocument();
  expect(screen.getByText('asha@example.com')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Edit' }));
  fireEvent.change(screen.getByLabelText('Department'), {
    target: { value: 'Information Technology' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Update student' }));

  expect(screen.getByText('24CS101')).toBeInTheDocument();
  expect(screen.getByText('Information Technology')).toBeInTheDocument();
  expect(screen.getByText('asha@example.com')).toBeInTheDocument();
});
