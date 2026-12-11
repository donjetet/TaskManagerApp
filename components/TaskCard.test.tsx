import React from 'react';
import { Alert } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { TaskCard } from './TaskCard';
import { Task } from '../types';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }));

const task: Task = {
  id: 't1',
  title: 'Book flights',
  description: 'Check prices first',
  status: 'pending',
  createdAt: new Date().toISOString(),
};

async function setup(overrides: Partial<Task> = {}) {
  const onToggle = jest.fn();
  const onDelete = jest.fn();
  await render(<TaskCard task={{ ...task, ...overrides }} onToggle={onToggle} onDelete={onDelete} />);
  return { onToggle, onDelete };
}

beforeEach(() => {
  mockPush.mockReset();
  jest.restoreAllMocks();
});

describe('TaskCard', () => {
  it('exposes the status toggle to screen readers as a checkbox', async () => {
    await setup();
    const toggle = screen.getByRole('checkbox', { name: 'Mark "Book flights" as completed' });
    expect(toggle).not.toBeChecked();
  });

  it('describes a completed task as checked', async () => {
    await setup({ status: 'completed' });
    const toggle = screen.getByRole('checkbox', { name: 'Mark "Book flights" as pending' });
    expect(toggle).toBeChecked();
  });

  it('toggles the task', async () => {
    const { onToggle } = await setup();
    await fireEvent.press(screen.getByRole('checkbox'));
    expect(onToggle).toHaveBeenCalledWith('t1');
  });

  it('asks before deleting, and deletes only once confirmed', async () => {
    const alert = jest.spyOn(Alert, 'alert');
    const { onDelete } = await setup();

    await fireEvent.press(screen.getByLabelText('Delete "Book flights"'));
    expect(onDelete).not.toHaveBeenCalled();

    const buttons = alert.mock.calls[0][2] ?? [];
    buttons.find((b) => b.style === 'destructive')?.onPress?.();
    expect(onDelete).toHaveBeenCalledWith('t1');
  });

  it('opens the task details', async () => {
    await setup();
    await fireEvent.press(screen.getByLabelText('Book flights, pending'));
    expect(mockPush).toHaveBeenCalledWith('/task/t1');
  });

  it('offers toggle and delete as screen-reader actions on the card itself', async () => {
    const alert = jest.spyOn(Alert, 'alert');
    const { onToggle } = await setup();
    const card = screen.getByLabelText('Book flights, pending');

    expect(card.props.accessibilityActions.map((a: { label: string }) => a.label)).toEqual([
      'Open details',
      'Mark as completed',
      'Delete',
    ]);

    await fireEvent(card, 'accessibilityAction', { nativeEvent: { actionName: 'toggle' } });
    expect(onToggle).toHaveBeenCalledWith('t1');

    await fireEvent(card, 'accessibilityAction', { nativeEvent: { actionName: 'delete' } });
    expect(alert).toHaveBeenCalled();
  });
});
