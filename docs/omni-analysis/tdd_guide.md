# TDD Guide: Smart Task Manager Application

## Overview
This guide provides a comprehensive test-driven development approach for implementing improvements to the Smart Task Manager application. All tests are designed to work with the existing file structure.

## Test Setup Requirements

First, install required testing dependencies:
```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Update `vite.config.ts` to include test configuration:

```typescript
/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
  },
});
```

Create `src/test/setup.ts`:
```typescript
import '@testing-library/jest-dom';
```

## Phase 1: Unit Tests

### 1.1 State Management Tests (`src/main.tsx` related)

Create `src/__tests__/stateManagement.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';

// Test local storage utilities
describe('Local Storage State Management', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should save and retrieve tasks from localStorage', () => {
    const testTasks = [
      { id: 1, text: 'Test task 1', completed: false },
      { id: 2, text: 'Test task 2', completed: true },
    ];
    
    localStorage.setItem('tasks', JSON.stringify(testTasks));
    const retrieved = JSON.parse(localStorage.getItem('tasks') || '[]');
    
    expect(retrieved).toEqual(testTasks);
    expect(retrieved).toHaveLength(2);
  });

  it('should return empty array when no tasks exist', () => {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    expect(tasks).toEqual([]);
  });

  it('should update task completion status in localStorage', () => {
    const tasks = [
      { id: 1, text: 'Test task', completed: false }
    ];
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
    const updatedTasks = tasks.map(t => 
      t.id === 1 ? { ...t, completed: true } : t
    );
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    
    const result = JSON.parse(localStorage.getItem('tasks') || '[]');
    expect(result[0].completed).toBe(true);
  });

  it('should handle task deletion from localStorage', () => {
    const tasks = [
      { id: 1, text: 'Task 1', completed: false },
      { id: 2, text: 'Task 2', completed: false },
    ];
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
    const filteredTasks = tasks.filter(t => t.id !== 1);
    localStorage.setItem('tasks', JSON.stringify(filteredTasks));
    
    const result = JSON.parse(localStorage.getItem('tasks') || '[]');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });
});
```

### 1.2 Filter and Search Logic Tests

Create `src/__tests__/filterSearch.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';

interface Task {
  id: number;
  text: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

describe('Task Filtering Logic', () => {
  const mockTasks: Task[] = [
    { id: 1, text: 'Buy groceries', completed: false, priority: 'high', category: 'personal' },
    { id: 2, text: 'Finish report', completed: true, priority: 'medium', category: 'work' },
    { id: 3, text: 'Call dentist', completed: false, priority: 'low', category: 'health' },
    { id: 4, text: 'Team meeting', completed: false, priority: 'high', category: 'work' },
  ];

  it('should filter tasks by completion status', () => {
    const activeTasks = mockTasks.filter(t => !t.completed);
    const completedTasks = mockTasks.filter(t => t.completed);
    
    expect(activeTasks).toHaveLength(3);
    expect(completedTasks).toHaveLength(1);
  });

  it('should filter tasks by priority', () => {
    const highPriorityTasks = mockTasks.filter(t => t.priority === 'high');
    expect(highPriorityTasks).toHaveLength(2);
    expect(highPriorityTasks.every(t => t.priority === 'high')).toBe(true);
  });

  it('should filter tasks by category', () => {
    const workTasks = mockTasks.filter(t => t.category === 'work');
    expect(workTasks).toHaveLength(2);
  });

  it('should search tasks by text', () => {
    const searchQuery = 'report';
    const searchedTasks = mockTasks.filter(t => 
      t.text.toLowerCase().includes(searchQuery.toLowerCase())
    );
    expect(searchedTasks).toHaveLength(1);
    expect(searchedTasks[0].text).toContain('report');
  });

  it('should combine search and filter criteria', () => {
    const searchQuery = 'meeting';
    const filteredTasks = mockTasks
      .filter(t => !t.completed)
      .filter(t => t.text.toLowerCase().includes(searchQuery.toLowerCase()))
      .filter(t => t.priority === 'high');
    
    expect(filteredTasks).toHaveLength(1);
    expect(filteredTasks[0].text).toBe('Team meeting');
  });

  it('should handle empty search results', () => {
    const searchQuery = 'nonexistent';
    const results = mockTasks.filter(t => 
      t.text.toLowerCase().includes(searchQuery.toLowerCase())
    );
    expect(results).toHaveLength(0);
  });
});
```

### 1.3 Data Validation Tests

Create `src/__tests__/validation.test.ts`:

```typescript
import { describe, it, expect } from 'vitest';

interface TaskInput {
  text: string;
  priority?: string;
  category?: string;
  dueDate?: string;
}

describe('Task Validation', () => {
  const validateTask = (task: TaskInput): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!task.text || task.text.trim().length === 0) {
      errors.push('Task text is required');
    } else if (task.text.trim().length > 200) {
      errors.push('Task text must be 200 characters or less');
    }
    
    if (task.priority && !['high', 'medium', 'low'].includes(task.priority)) {
      errors.push('Invalid priority level');
    }
    
    if (task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString())) {
      errors.push('Due date cannot be in the past');
    }
    
    return { valid: errors.length === 0, errors };
  };

  it('should validate a valid task', () => {
    const result = validateTask({
      text: 'Complete project report',
      priority: 'high',
      category: 'work',
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('should reject empty task text', () => {
    const result = validateTask({ text: '' });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Task text is required');
  });

  it('should reject whitespace-only task text', () => {
    const result = validateTask({ text: '   ' });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Task text is required');
  });

  it('should reject too long task text', () => {
    const longText = 'a'.repeat(201);
    const result = validateTask({ text: longText });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Task text must be 200 characters or less');
  });

  it('should reject invalid priority', () => {
    const result = validateTask({ 
      text: 'Test task',
      priority: 'urgent' 
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Invalid priority level');
  });

  it('should reject past due dates', () => {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const result = validateTask({ 
      text: 'Test task',
      dueDate: yesterday 
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Due date cannot be in the past');
  });
});
```

## Phase 2: Integration Tests

### 2.1 App Component Integration Tests

Create `src/__tests__/App.test.tsx`:

```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('App Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should render the main application header', () => {
    render(<App />);
    expect(screen.getByText(/task manager/i)).toBeInTheDocument();
  });

  it('should add a new task', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Buy groceries');
    await user.click(addButton);
    
    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  });

  it('should not add empty tasks', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const addButton = screen.getByRole('button', { name: /add/i });
    await user.click(addButton);
    
    const tasks = screen.queryAllByRole('listitem');
    expect(tasks).toHaveLength(0);
  });

  it('should toggle task completion', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Add a task first
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Test task');
    await user.click(addButton);
    
    // Toggle completion
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);
    
    expect(checkbox).toBeChecked();
  });

  it('should delete a task', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Add a task
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Task to delete');
    await user.click(addButton);
    
    // Delete the task
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    await user.click(deleteButton);
    
    expect(screen.queryByText('Task to delete')).not.toBeInTheDocument();
  });

  it('should filter tasks by completion status', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Add multiple tasks
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Active task');
    await user.click(addButton);
    
    await user.type(input, 'Completed task');
    await user.click(addButton);
    
    // Complete one task
    const checkboxes = screen.getAllByRole('checkbox');
    await user.click(checkboxes[1]);
    
    // Filter to show only active tasks
    const filterSelect = screen.getByRole('combobox', { name: /filter/i });
    await user.selectOptions(filterSelect, 'active');
    
    expect(screen.getByText('Active task')).toBeInTheDocument();
    expect(screen.queryByText('Completed task')).not.toBeInTheDocument();
  });

  it('should persist tasks after page refresh', async () => {
    const user = userEvent.setup();
    
    // First render - add a task
    const { unmount } = render(<App />);
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Persistent task');
    await user.click(addButton);
    
    unmount();
    
    // Second render - check if task persists
    render(<App />);
    expect(screen.getByText('Persistent task')).toBeInTheDocument();
  });

  it('should search tasks', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    // Add a specific task
    const input = screen.getByPlaceholderText(/add a new task/i);
    const addButton = screen.getByRole('button', { name: /add/i });
    
    await user.type(input, 'Very specific task name');
    await user.click(addButton);
    
    // Search for it
    const searchInput = screen.getByPlaceholderText(/search/i);
    await user.type(searchInput, 'specific');
    
    expect(screen.getByText('Very specific task name')).toBeInTheDocument();
    expect(screen.queryByText('Other task')).not.toBeInTheDocument();
  });
});
```

### 2.2 Performance Integration Tests

Create `src/__tests__/performance.test.ts`:

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Application Performance', () => {
  const generateMockTasks = (count: number) => {
    const tasks = [];
    for (let i = 0; i < count; i++) {
      tasks.push({
        id: i,
        text: `Task ${i}`,
        completed: i % 2 === 0,
        priority: ['high', 'medium', 'low'][i % 3],
        category: ['work', 'personal', 'health'][i % 3],
      });
    }
    return tasks;
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('should render 100 tasks without performance issues', async () => {
    const tasks = generateMockTasks(100);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    const startTime = performance.now();
    render(<App />);
    const endTime = performance.now();
    
    const renderTime = endTime - startTime;
    expect(renderTime).toBeLessThan(1000); // Should render in less than 1 second
  });

  it('should filter tasks efficiently with large dataset', async () => {
    const user = userEvent.setup();
    const tasks = generateMockTasks(50);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    render(<App />);
    
    // Test filter performance
    const filterSelect = screen.getByRole('combobox', { name: /filter/i });
    
    const startTime = performance.now();
    await user.selectOptions(filterSelect, 'completed');
    const endTime = performance.now();
    
    expect(endTime - startTime).toBeLessThan(100);
  });
});
```

## Phase 3: Test Execution Commands

Add to `package.json`:
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:watch": "vitest --watch"
  }
}
```

Run tests:
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## Expected Test Results

After implementing and running all tests, you should see:
- 10+ passing unit tests covering state management, filtering, and validation
- 8+ passing integration tests for core user interactions
- High code coverage (>80%) for critical application logic

## Implementation Order

1. Start with validation tests (easiest, foundational)
2. Implement state management tests
3. Add filtering and search logic tests
4. Run integration tests
5. Optimize based on performance tests

This TDD guide ensures robust, maintainable code while providing comprehensive test coverage for all suggested improvements.