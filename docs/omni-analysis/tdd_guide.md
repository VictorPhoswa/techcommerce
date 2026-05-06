# TDD Guide: Transforming Techcommerce to Pre-Sales Consulting with Chat Bot

## Overview
Transform the existing Techcommerce application into a Pre-Sales Consulting platform with an integrated floating chat bot feature.

## Test Categories

### 1. **Rebranding Tests**

#### Unit Tests

```typescript
// src/App.test.tsx
describe('App Rebranding Tests', () => {
  test('should render Pre-Sales Consulting title instead of Techcommerce', () => {
    // Verify header shows "Pre-Sales Consulting"
  });

  test('should update meta tags and document title', () => {
    // Verify document.title includes "Pre-Sales Consulting"
  });

  test('should render company description related to consulting services', () => {
    // Verify paragraph contains consulting-related content
  });

  test('should not contain any Techcommerce references', () => {
    // Scan rendered output for "Techcommerce" string - should be absent
  });

  test('should update all route paths and navigation labels', () => {
    // Verify navigation items reflect consulting services
  });
});
```

### 2. **Chat Bot Component Tests**

#### Unit Tests for Chat Bot Component

```typescript
// src/components/ChatBot.test.tsx
describe('ChatBot Component', () => {
  test('should render floating button in bottom-right corner', () => {
    // Verify button has right-0 bottom-0 positioning
  });

  test('should display chat icon by default', () => {
    // Verify chat bubble icon is visible
  });

  test('should open chat window on button click', () => {
    // Simulate click and verify chat window appears
  });

  test('should close chat window on close button click', () => {
    // Open chat, then close and verify window disappears
  });

  test('should display welcome message when chat opens', () => {
    // Verify initial system message about consulting services
  });

  test('should have minimize/maximize functionality', () => {
    // Test toggle between expanded and minimized states
  });

  test('should be responsive on mobile devices', () => {
    // Verify proper sizing on small viewports
  });

  test('should not overlap other content when collapsed', () => {
    // Verify collapsed state has minimal footprint
  });

  test('should have accessible labels and ARIA attributes', () => {
    // Check for aria-label, role attributes
  });

  test('should escape keyboard focus correctly', () => {
    // Tab navigation works properly within chat
  });
});
```

### 3. **Chat Bot Functionality Tests**

#### Unit Tests for Chat Logic

```typescript
// src/hooks/useChatBot.test.ts
describe('Chat Bot Logic', () => {
  test('should initialize with empty message history', () => {
    // Verify message array is empty on initialization
  });

  test('should add user message to history on send', () => {
    // Send message and verify it appears in history
  });

  test('should generate automated response for consultation queries', () => {
    // Send "consulting services" and verify response about services
  });

  test('should handle contact information requests', () => {
    // Request contact info and verify proper response with email/phone
  });

  test('should handle empty message submission', () => {
    // Attempt to send empty string, should be rejected
  });

  test('should limit chat history to last 50 messages', () => {
    // Send 60 messages and verify only last 50 are stored
  });

  test('should clear chat history on clear action', () => {
    // Add messages, clear, verify empty state
  });

  test('should scroll to latest message automatically', () => {
    // Verify scroll position after adding new message
  });

  test('should handle typing indicator correctly', () => {
    // Verify typing indicator appears/disappears appropriately
  });
});
```

### 4. **Integration Tests**

```typescript
// src/App.integration.test.tsx
describe('Application Integration Tests', () => {
  test('should render complete Pre-Sales Consulting layout with chat', () => {
    // Render full app and verify all elements present
  });

  test('should maintain chat state across page navigation', () => {
    // Navigate between pages and verify chat state persists
  });

  test('should handle multiple chat sessions correctly', () => {
    // Simulate multiple user sessions and verify isolation
  });

  test('should load initial state from localStorage if available', () => {
    // Set localStorage with chat history, reload, verify restored
  });

  test('should save chat state to localStorage on updates', () => {
    // Send message, verify localStorage updated
  });

  test('should handle network errors gracefully', () => {
    // Simulate offline mode, verify appropriate error message
  });

  test('should validate email capture flow', () => {
    // Test complete flow: chat -> request contact -> email capture
  });

  test('should integrate with contact form submission', () => {
    // Verify chat can trigger contact form or lead capture
  });
});
```

### 5. **Styling and UI Tests**

```typescript
// src/components/ChatBot.styles.test.ts
describe('Chat Bot Styling', () => {
  test('should use company brand colors', () => {
    // Verify primary and secondary colors are from brand palette
  });

  test('should have proper z-index above other content', () => {
    // Verify z-index value is sufficiently high (e.g., 50+)
  });

  test('should have smooth transition animations', () => {
    // Check for CSS transitions on open/close
  });

  test('should display on all viewport sizes', () => {
    // Test rendering at 320px, 768px, 1024px, 1440px
  });

  test('should have proper shadow/elevation for floating effect', () => {
    // Verify box-shadow or elevation styles applied
  });

  test('should not break existing layout on other pages', () => {
    // Verify no layout shifts when chat appears
  });
});
```

## Implementation Order

### Phase 1: Rebranding
1. Update `src/App.tsx` - Change title, description, and content
2. Update navigation items
3. Remove Techcommerce-specific components

### Phase 2: Chat Bot Component
1. Create `src/components/ChatBot.tsx` with basic structure
2. Create `src/hooks/useChatBot.ts` for state management
3. Add floating position styling
4. Implement open/close toggle

### Phase 3: Chat Functionality
1. Add message history management
2. Implement automated responses for consulting topics
3. Add contact information capture
4. Implement typing indicators

### Phase 4: Integration
1. Add ChatBot to `src/App.tsx`
2. Implement persistence using localStorage
3. Add responsive design
4. Polish animations and transitions

## Test Execution Commands

```bash
# Run all tests
npm test

# Run specific test file
npm test -- --testPathPattern=ChatBot

# Run with coverage
npm test -- --coverage

# Run in watch mode during development
npm test -- --watch
```

## Acceptance Criteria

- [ ] All Techcommerce references replaced with Pre-Sales Consulting
- [ ] Chat bot visible and functional in bottom-right corner
- [ ] Automated responses for basic consulting queries
- [ ] Contact form integration from chat
- [ ] Responsive design across devices
- [ ] Local state persistence
- [ ] Accessibility compliance
- [ ] All unit tests passing
- [ ] Integration tests passing
- [ ] No regression in existing functionality

## Test Data Examples

```typescript
// Sample test data for chat interactions
const mockConsultingQuery = "Tell me about your consulting services";
const mockPricingQuery = "How much does consulting cost?";
const mockContactRequest = "I want to speak with a consultant";
const mockInvalidInput = "";

// Expected responses
const expectedServiceResponse = "We offer strategy, technology, and operations consulting...";
const expectedContactResponse = "Please provide your email and we'll connect you...";
```

This TDD guide ensures systematic transformation of the application while maintaining test coverage and adding new functionality incrementally.