# TDD Guide: Contact Chat Bot Integration

## Overview
Add a floating chatbot icon to the home page that enables users to chat, submit contact requests, and place service requests.

## Test Structure

```markdown
# Contact Chat Bot - TDD Guide

## Prerequisites
- Existing test runner (Vitest configured via vite.config.ts)
- React Testing Library (available from vite-env.d.ts)
- No additional dependencies required

---

## Unit Tests

### 1. ChatBotIcon Component
**File:** `src/__tests__/ChatBotIcon.test.tsx` (new)

```typescript
// Test 1.1: Renders floating button
// Test 1.2: Button has correct accessibility attributes
// Test 1.3: Icon appears as SVG or emoji

import { render, screen } from '@testing-library/react';
import ChatBotIcon from '../components/ChatBotIcon';

describe('ChatBotIcon', () => {
  it('renders a floating button on screen', () => {
    render(<ChatBotIcon onClick={jest.fn()} />);
    const button = screen.getByRole('button', { name: /chat|contact|help/i });
    expect(button).toBeInTheDocument();
  });

  it('has fixed positioning class', () => {
    render(<ChatBotIcon onClick={jest.fn()} />);
    const button = screen.getByRole('button');
    expect(button.className).toContain('fixed');
  });

  it('displays chat icon', () => {
    render(<ChatBotIcon onClick={jest.fn()} />);
    const icon = screen.getByTestId('chat-icon');
    expect(icon).toBeInTheDocument();
  });
});
```

### 2. ChatWidget Component
**File:** `src/__tests__/ChatWidget.test.tsx` (new)

```typescript
// Test 2.1: Renders chat interface when open
// Test 2.2: Shows contact form fields (name, email, message)
// Test 2.3: Shows request form fields (name, email, request type, details)
// Test 2.4: Toggles between chat/contact/request modes

import { render, screen, fireEvent } from '@testing-library/react';
import ChatWidget from '../components/ChatWidget';

describe('ChatWidget', () => {
  it('renders contact form with required fields', () => {
    render(<ChatWidget mode="contact" />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
  });

  it('renders request form with type selector', () => {
    render(<ChatWidget mode="request" />);
    expect(screen.getByLabelText(/request type/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/details/i)).toBeInTheDocument();
  });

  it('has submit button for forms', () => {
    render(<ChatWidget mode="contact" />);
    expect(screen.getByRole('button', { name: /submit|send/i })).toBeInTheDocument();
  });
});
```

### 3. useChatForm Hook
**File:** `src/__tests__/useChatForm.test.ts` (new)

```typescript
// Test 3.1: Initial state is empty
// Test 3.2: Handles input changes
// Test 3.3: Validates required fields
// Test 3.4: Submits form data

import { renderHook, act } from '@testing-library/react';
import useChatForm from '../hooks/useChatForm';

describe('useChatForm', () => {
  it('returns initial empty form state', () => {
    const { result } = renderHook(() => useChatForm('contact'));
    expect(result.current.formData).toEqual({
      name: '',
      email: '',
      message: '',
    });
  });

  it('updates field values on change', () => {
    const { result } = renderHook(() => useChatForm('contact'));
    act(() => {
      result.current.handleChange('name', 'John Doe');
    });
    expect(result.current.formData.name).toBe('John Doe');
  });

  it('validates email format', () => {
    const { result } = renderHook(() => useChatForm('contact'));
    act(() => {
      result.current.handleChange('email', 'invalid-email');
    });
    expect(result.current.errors.email).toBeDefined();
  });
});
```

### 4. Form Validation Utilities
**File:** `src/__tests__/validation.test.ts` (new)

```typescript
// Test 4.1: Validates required fields are not empty
// Test 4.2: Validates email format
// Test 4.3: Returns appropriate error messages
// Test 4.4: Handles special characters

import { validateEmail, validateRequired, validateForm } from '../utils/validation';

describe('validation utilities', () => {
  it('validates email format', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('invalid')).toBe(false);
  });

  it('returns empty string for valid required fields', () => {
    expect(validateRequired('John', 'Name')).toBe('');
  });

  it('returns error for empty required fields', () => {
    expect(validateRequired('', 'Name')).toContain('required');
  });
});
```

---

## Integration Tests

### 5. ChatBot Full Integration
**File:** `src/__tests__/ChatBot.test.tsx` (new)

```typescript
// Test 5.1: Toggles widget visibility on icon click
// Test 5.2: Switches between tabs (Chat, Contact, Request)
// Test 5.3: Submits contact form successfully
// Test 5.4: Submits request form successfully
// Test 5.5: Shows error on invalid form submission

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';

describe('ChatBot Integration', () => {
  beforeEach(() => {
    render(<App />);
  });

  it('opens chat widget when floating icon is clicked', () => {
    const chatButton = screen.getByRole('button', { name: /chat/i });
    fireEvent.click(chatButton);
    
    expect(screen.getByTestId('chat-widget')).toBeVisible();
  });

  it('switches to contact form tab', () => {
    const chatButton = screen.getByRole('button', { name: /chat/i });
    fireEvent.click(chatButton);
    
    const contactTab = screen.getByRole('tab', { name: /contact/i });
    fireEvent.click(contactTab);
    
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
  });

  it('submits contact form with valid data', async () => {
    const chatButton = screen.getByRole('button', { name: /chat/i });
    fireEvent.click(chatButton);
    
    fireEvent.click(screen.getByRole('tab', { name: /contact/i }));
    
    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'John Doe' }
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'john@example.com' }
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Hello, I need help' }
    });
    
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    
    await waitFor(() => {
      expect(screen.getByText(/success/i)).toBeInTheDocument();
    });
  });

  it('prevents submission with invalid email', () => {
    const chatButton = screen.getByRole('button', { name: /chat/i });
    fireEvent.click(chatButton);
    
    fireEvent.click(screen.getByRole('tab', { name: /contact/i }));
    
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'invalid-email' }
    });
    
    fireEvent.click(screen.getByRole('button', { name: /submit/i }));
    
    expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
  });
});
```

### 6. App Component Integration
**File:** `src/__tests__/App.test.tsx` (modified or new)

```typescript
// Test 6.1: App renders with chat bot icon on home page
// Test 6.2: Chat bot persists across page navigation (if applicable)

import { render, screen } from '@testing-library/react';
import App from '../App';

describe('App Integration with ChatBot', () => {
  it('renders chat bot icon on main page', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /chat/i })).toBeInTheDocument();
  });

  it('chat bot icon remains visible while scrolling', () => {
    render(<App />);
    const chatButton = screen.getByRole('button', { name: /chat/i });
    const styles = window.getComputedStyle(chatButton);
    
    expect(styles.position).toBe('fixed');
    expect(styles.bottom).toBeDefined();
    expect(styles.right).toBeDefined();
  });
});
```

---

## Implementation Checklist

### Components to Create:
- [ ] `src/components/ChatBotIcon.tsx` - Floating icon button
- [ ] `src/components/ChatWidget.tsx` - Main chat/contact/request widget
- [ ] `src/components/ContactForm.tsx` - Contact form component
- [ ] `src/components/RequestForm.tsx` - Request form component
- [ ] `src/components/ChatInterface.tsx` - Simple chat interface

### Hooks to Create:
- [ ] `src/hooks/useChatForm.ts` - Form state management
- [ ] `src/hooks/useChatBot.ts` - Chatbot toggle/visibility

### Utilities:
- [ ] `src/utils/validation.ts` - Form validation helpers
- [ ] `src/utils/api.ts` - API call helpers (for submitting forms)

### Styles to Add in `tailwind.config.js`:
- [ ] Floating button positioning classes
- [ ] Chat widget animations
- [ ] Tab navigation styles

### Update `src/App.tsx`:
- [ ] Import and render ChatBotIcon component
- [ ] Import and render ChatWidget component (conditionally)

---

## Test Execution Order

1. Run unit tests: `npx vitest run src/__tests__/ChatBotIcon.test.tsx`
2. Run integration tests: `npx vitest run src/__tests__/ChatBot.test.tsx`
3. Run all tests: `npx vitest`

## Expected Coverage
- Components: 100% line coverage
- Hooks: 80%+ branch coverage
- Integration: Main user flows covered
```

This guide provides a complete TDD approach for implementing the contact chatbot feature using only the existing project infrastructure and no additional dependencies.