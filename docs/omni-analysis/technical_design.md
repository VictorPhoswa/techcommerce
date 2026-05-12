# Technical Design: Contact Chat Bot Integration

## C1: Context & Requirements

**Business Need:** Add an intelligent contact/chat bot interface to the home page that provides:
- Floating bot icon for accessibility
- Real-time chat functionality for user inquiries
- Contact form submission capability
- Service request placement

**User Flow:**
1. User sees floating bot icon on home page
2. Clicking icon opens chat interface
3. User can: send messages, fill contact form, or place service requests
4. Bot responds with predefined responses or escalates

**Constraints:**
- No external library installations
- Only modify files in `Known repository files` list
- Must work within existing React + TypeScript setup

## C2: Component Architecture

```
src/
├── components/
│   └── ContactBot/
│       ├── index.tsx              # Main export
│       ├── BotIcon.tsx            # Floating button component
│       ├── ChatWindow.tsx         # Chat interface container
│       ├── ChatMessage.tsx        # Individual message component
│       ├── QuickActions.tsx       # Predefined action buttons
│       └── RequestForm.tsx        # Contact/request form
├── hooks/
│   └── useBotState.ts            # State management hook
├── types/
│   └── chatbot.ts                # Type definitions
└── utils/
    └── botResponses.ts           # Response logic
```

## C3: Detailed Design

### 3.1 Type Definitions (`src/types/chatbot.ts`)
```typescript
export interface BotMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type: 'text' | 'form' | 'request';
}

export interface ContactRequest {
  name: string;
  email: string;
  phone?: string;
  message: string;
  requestType: 'contact' | 'service' | 'support';
}

export type BotState = 'idle' | 'chatting' | 'contacting' | 'requesting';
```

### 3.2 Bot Icon Component (`src/components/ContactBot/BotIcon.tsx`)
```typescript
// Floating action button
// Position: fixed, bottom-4 right-4
// States: idle (default), active (when chat open)
// Click handler: toggles chat window visibility
// Uses CSS transitions for smooth appearance
```

### 3.3 Chat Window Component (`src/components/ContactBot/ChatWindow.tsx`)
```typescript
// Props: isOpen, onClose, messages, onSendMessage
// Contains:
//   - Header with bot name and close button
//   - Message list (scrollable)
//   - Input area with text field
//   - Quick action buttons
// Dimensions: 350px x 500px max
// Animations: slide-in from bottom-right
```

### 3.4 State Management Hook (`src/hooks/useBotState.ts`)
```typescript
// Manages:
// - isOpen: boolean (chat visibility)
// - messages: BotMessage[] (conversation history)
// - currentState: BotState (current bot mode)
// - unreadCount: number (for badge notification)

// Methods:
// - toggleChat(): void
// - sendMessage(text: string): void
// - openForm(type: 'contact' | 'request'): void
// - submitRequest(data: ContactRequest): void
```

### 3.5 Home Page Integration (`src/App.tsx`)
```typescript
// Import ContactBot from './components/ContactBot'
// Add <ContactBot /> as sibling to existing content
// No modification to other components required
// Uses React.Portal for proper z-indexing
```

### 3.6 Response Logic (`src/utils/botResponses.ts`)
```typescript
// Predefined response templates:
// - Greeting: "Hello! How can I help you today?"
// - Options: ["Chat with us", "Contact form", "Place request"]
// - Fallback: "I'll connect you with a human representative"
// - Request confirmation: "Your request has been submitted"
```

## C4: Data Flow & State Management

```mermaid
graph TD
    A[BotIcon] -->|click| B[useBotState.toggleChat]
    B -->|isOpen: true| C[ChatWindow]
    C -->|user message| D[handleMessage]
    D -->|analyze intent| E[botResponses]
    E -->|response| F[addBotMessage]
    C -->|quick action| G[openForm]
    G -->|form submit| H[submitRequest]
    H -->|confirmation| F
```

## SOLID Design Decisions

### Single Responsibility
- **BotIcon.tsx**: Only renders the floating button with animation state
- **ChatWindow.tsx**: Only renders the chat interface container
- **ChatMessage.tsx**: Only renders individual message bubbles
- **QuickActions.tsx**: Only renders predefined action buttons
- **RequestForm.tsx**: Only renders the contact/request form

### Open/Closed
- Use TypeScript interfaces for all data structures
- Bot responses are configurable via a response map object
- New message types can be added by extending `BotMessage.type` union
- New bot states can be added via extending `BotState` union

### Liskov Substitution
- All chat components accept `BotMessage[]` as input
- Any component can replace another if it implements the same prop interface
- The form component can be replaced with any component implementing `onSubmit: (data: ContactRequest) => void`

### Interface Segregation
- `ContactBot` main component exposes only `isOpen` and `onClose` props
- Internal components have minimal, focused prop interfaces
- `useBotState` hook returns only what components need via selective exports

### Dependency Inversion
- Components depend on `BotMessage` and `ContactRequest` abstractions, not concrete implementations
- Bot response logic is injected via a response strategy module
- State management is abstracted behind `useBotState` hook interface

## Implementation Steps

1. Create type definitions in `src/types/chatbot.ts`
2. Implement state management hook at `src/hooks/useBotState.ts`
3. Create bot response utility at `src/utils/botResponses.ts`
4. Build `BotIcon.tsx` with CSS transitions
5. Build `ChatMessage.tsx` for rendering messages
6. Build `QuickActions.tsx` with predefined buttons
7. Build `RequestForm.tsx` for contact/request forms
8. Build `ChatWindow.tsx` composing all sub-components
9. Create `index.tsx` to export the `ContactBot` component
10. Integrate into `src/App.tsx` by importing `<ContactBot />`