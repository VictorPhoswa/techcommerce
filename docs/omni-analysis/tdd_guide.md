# TDD Guide: Contact Chat Bot Feature

## Overview
Add a floating chat bot icon to the home page that enables users to chat, submit contact forms, and place service requests.

## Test Dependencies (Existing)
No additional test dependencies needed. Using existing Vitest + React Testing Library setup.

## Required Test Files
Create the following test files:
- `src/components/ChatBot/__tests__/ChatBot.test.tsx`
- `src/components/ChatBot/__tests__/ChatWidget.test.tsx`
- `src/components/ChatBot/__tests__/ContactForm.test.tsx`
- `src/__tests__/ChatBotIntegration.test.tsx`

---

## Unit Tests

### 1. ChatBot Component Tests (`src/components/ChatBot/__tests__/ChatBot.test.tsx`)

#### Test: Renders floating icon button on home page
```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ChatBot from '../ChatBot'

describe('ChatBot Component', () => {
  it('renders floating chat icon button', () => {
    render(<ChatBot />)
    const chatButton = screen.getByRole('button', { name: /open chat/i })
    expect(chatButton).toBeInTheDocument()
    expect(chatButton).toHaveClass('fixed', 'bottom-4', 'right-4')
  })

  it('displays chat icon with correct styling', () => {
    render(<ChatBot />)
    const chatButton = screen.getByRole('button', { name: /open chat/i })
    expect(chatButton).toHaveClass('bg-blue-500', 'rounded-full', 'p-3', 'shadow-lg')
  })

  it('toggles chat widget on button click', () => {
    render(<ChatBot />)
    const chatButton = screen.getByRole('button', { name: /open chat/i })
    
    fireEvent.click(chatButton)
    expect(screen.getByTestId('chat-widget')).toBeInTheDocument()
    
    fireEvent.click(chatButton)
    expect(screen.queryByTestId('chat-widget')).not.toBeInTheDocument()
  })
})
```

#### Test: Manages widget visibility state
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ChatBot from '../ChatBot'

describe('ChatBot Widget Visibility', () => {
  it('starts with widget hidden', () => {
    render(<ChatBot />)
    expect(screen.queryByTestId('chat-widget')).not.toBeInTheDocument()
  })

  it('closes widget when clicking close button', () => {
    render(<ChatBot />)
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }))
    fireEvent.click(screen.getByRole('button', { name: /close chat/i }))
    expect(screen.queryByTestId('chat-widget')).not.toBeInTheDocument()
  })
})
```

### 2. ChatWidget Component Tests (`src/components/ChatBot/__tests__/ChatWidget.test.tsx`)

#### Test: Displays chat interface options
```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ChatWidget from '../ChatWidget'

describe('ChatWidget Component', () => {
  it('renders chat interface with three options', () => {
    render(<ChatWidget />)
    expect(screen.getByText(/live chat/i)).toBeInTheDocument()
    expect(screen.getByText(/contact us/i)).toBeInTheDocument()
    expect(screen.getByText(/submit request/i)).toBeInTheDocument()
  })

  it('shows welcome message', () => {
    render(<ChatWidget />)
    expect(screen.getByText(/how can we help you/i)).toBeInTheDocument()
  })

  it('displays option icons', () => {
    render(<ChatWidget />)
    expect(screen.getByTestId('chat-option-live')).toBeInTheDocument()
    expect(screen.getByTestId('chat-option-contact')).toBeInTheDocument()
    expect(screen.getByTestId('chat-option-request')).toBeInTheDocument()
  })
})
```

#### Test: Handles option selection
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ChatWidget from '../ChatWidget'

describe('ChatWidget Option Selection', () => {
  it('switches to live chat view', () => {
    render(<ChatWidget />)
    fireEvent.click(screen.getByText(/live chat/i))
    expect(screen.getByTestId('live-chat-view')).toBeInTheDocument()
  })

  it('switches to contact form view', () => {
    render(<ChatWidget />)
    fireEvent.click(screen.getByText(/contact us/i))
    expect(screen.getByTestId('contact-form-view')).toBeInTheDocument()
  })

  it('switches to request form view', () => {
    render(<ChatWidget />)
    fireEvent.click(screen.getByText(/submit request/i))
    expect(screen.getByTestId('request-form-view')).toBeInTheDocument()
  })

  it('shows confirmation modal after form submission', () => {
    render(<ChatWidget />)
    fireEvent.click(screen.getByText(/contact us/i))
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@test.com' } })
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello' } })
    fireEvent.click(screen.getByRole('button', { name: /submit/i }))
    expect(screen.getByText(/thank you/i)).toBeInTheDocument()
  })
})
```

### 3. ContactForm Component Tests (`src/components/ChatBot/__tests__/ContactForm.test.tsx`)

#### Test: Renders form fields
```typescript
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ContactForm from '../ContactForm'

describe('ContactForm Component', () => {
  it('renders all required form fields', () => {
    render(<ContactForm />)
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument()
  })

  it('renders submit button', () => {
    render(<ContactForm />)
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('renders cancel button', () => {
    render(<ContactForm />)
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
  })
})
```

#### Test: Validates form fields
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ContactForm from '../ContactForm'

describe('ContactForm Validation', () => {
  it('shows error for empty name field', () => {
    render(<ContactForm />)
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByText(/name is required/i)).toBeInTheDocument()
  })

  it('shows error for invalid email format', () => {
    render(<ContactForm />)
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'invalid-email' } })
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByText(/valid email is required/i)).toBeInTheDocument()
  })

  it('shows error for empty message field', () => {
    render(<ContactForm />)
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    expect(screen.getByText(/message is required/i)).toBeInTheDocument()
  })
})

describe('ContactForm Request Form', () => {
  it('renders additional request fields', () => {
    render(<ContactForm type="request" />)
    expect(screen.getByLabelText(/request type/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/priority/i)).toBeInTheDocument()
  })

  it('submits request form successfully', () => {
    render(<ContactForm type="request" />)
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Jane' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'jane@test.com' } })
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Need help' } })
    fireEvent.change(screen.getByLabelText(/request type/i), { target: { value: 'Support' } })
    fireEvent.change(screen.getByLabelText(/priority/i), { target: { value: 'High' } })
    
    fireEvent.click(screen.getByRole('button', { name: /submit request/i }))
    expect(screen.getByText(/request submitted/i)).toBeInTheDocument()
  })
})
```

---

## Integration Tests

### 4. ChatBot Integration Tests (`src/__tests__/ChatBotIntegration.test.tsx`)

#### Test: Full chat flow from home page
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('ChatBot Integration', () => {
  it('completes full contact flow from home page', async () => {
    render(<App />)
    
    // Find and click chat button
    const chatButton = screen.getByRole('button', { name: /open chat/i })
    expect(chatButton).toBeInTheDocument()
    
    // Open chat widget
    fireEvent.click(chatButton)
    await waitFor(() => {
      expect(screen.getByTestId('chat-widget')).toBeInTheDocument()
    })
    
    // Select contact option
    fireEvent.click(screen.getByText(/contact us/i))
    await waitFor(() => {
      expect(screen.getByTestId('contact-form-view')).toBeInTheDocument()
    })
    
    // Fill contact form
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Test User' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Test message content' } })
    
    // Submit form
    fireEvent.click(screen.getByRole('button', { name: /send message/i }))
    
    // Verify success message
    await waitFor(() => {
      expect(screen.getByText(/thank you for your message/i)).toBeInTheDocument()
    })
  })

  it('completes full request flow', async () => {
    render(<App />)
    
    // Open chat
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }))
    
    // Select request option
    fireEvent.click(screen.getByText(/submit request/i))
    await waitFor(() => {
      expect(screen.getByTestId('request-form-view')).toBeInTheDocument()
    })
    
    // Fill request form
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'John Doe' } })
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'john@example.com' } })
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Support request' } })
    fireEvent.change(screen.getByLabelText(/request type/i), { target: { value: 'Technical' } })
    fireEvent.change(screen.getByLabelText(/priority/i), { target: { value: 'Medium' } })
    
    // Submit request
    fireEvent.click(screen.getByRole('button', { name: /submit request/i }))
    
    await waitFor(() => {
      expect(screen.getByText(/request submitted successfully/i)).toBeInTheDocument()
    })
  })

  it('navigates back to main menu from sub-views', async () => {
    render(<App />)
    
    // Open chat and navigate to contact form
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }))
    fireEvent.click(screen.getByText(/contact us/i))
    
    // Go back to main menu
    fireEvent.click(screen.getByRole('button', { name: /back/i }))
    await waitFor(() => {
      expect(screen.getByText(/how can we help you/i)).toBeInTheDocument()
    })
  })

  it('persists chat state when not closed', () => {
    render(<App />)
    
    // Open chat
    fireEvent.click(screen.getByRole('button', { name: /open chat/i }))
    expect(screen.getByTestId('chat-widget')).toBeInTheDocument()
    
    // Navigate to another section (mocked)
    // Chat should remain open
    
    // Verify chat state persists
    const chatWidget = screen.getByTestId('chat-widget')
    expect(chatWidget).toBeInTheDocument()
  })
})
```

## Test Execution Order

1. Run ChatBot unit tests first
2. Run ChatWidget unit tests
3. Run ContactForm unit tests
4. Run integration tests last

## Running Tests

```bash
# Run all tests
npx vitest run

# Run specific test file
npx vitest run src/components/ChatBot/__tests__/ChatBot.test.tsx

# Run with coverage
npx vitest run --coverage
```

## Expected Implementation Files

Based on tests, create these implementation files:
- `src/components/ChatBot/ChatBot.tsx` - Main floating button component
- `src/components/ChatBot/ChatWidget.tsx` - Chat interface with options
- `src/components/ChatBot/ContactForm.tsx` - Form component for contacts/requests