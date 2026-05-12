# Technical Design: Contact Chat Bot Integration

## C1: Context Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                   Contact Chat Bot System                    │
│                                                              │
│  ┌─────────────┐    ┌──────────────┐    ┌───────────────┐   │
│  │  Home Page   │    │  Chat Bot    │    │  Request Mgmt │   │
│  │  (src/App.tsx)│───▶│  Component    │───▶│  & Contact    │   │
│  └─────────────┘    └──────────────┘    └───────────────┘   │
│                                                              │
│  Actors:                                                     │
│  - User (browses, chats, submits requests)                   │
│  - App State (manages visibility/interaction state)          │
└─────────────────────────────────────────────────────────────┘
```

## C2: Container Diagram

```
┌─────────────────┐     ┌──────────────────────────────┐
│   App.tsx        │     │    ChatBot Container         │
│  (Root Shell)    │     │                              │
│  ┌───────────┐   │     │  ┌────────────────────┐     │
│  │ Home Page  │   │     │  │ ChatFloatingIcon   │     │
│  │ Content    │   │     │  │ (always visible)   │     │
│  └───────────┘   │     │  └────────────────────┘     │
│         │         │     │           │                 │
│         ▼         │     │           ▼                 │
│  ┌───────────┐   │     │  ┌────────────────────┐     │
│  │ ChatBot    │───┼─────┼─▶│ ChatPanel           │     │
│  │ Component  │   │     │  │ (togglable overlay) │     │
│  └───────────┘   │     │  └────────────────────┘     │
│         │         │     │           │                 │
│         ▼         │     │           ▼                 │
│  ┌───────────┐   │     │  ┌────────────────────┐     │
│  │ State      │   │     │  │ ContactForm         │     │
│  │ Management │   │     │  │ (request submission)│     │
│  └───────────┘   │     │  └────────────────────┘     │
└─────────────────┘     └──────────────────────────────┘
```

## C3: Component Design

### Component Hierarchy
```
src/App.tsx
  └── ChatBotWrapper ─── ChatFloatingIcon (fixed position)
       └── ChatPanel (conditionally rendered, z-index overlay)
            ├── ChatHeader (title, minimize/close controls)
            ├── ChatMessages (scrollable message list)
            ├── ChatInput (text input + send button)
            ├── QuickActions (predefined buttons: Contact, Request)
            └── RequestForm (expandable form for requests)
```

### Data Flow
```
User clicks icon → toggle ChatPanel visibility
User sends message → store in local state, display in ChatMessages
User clicks "Contact" → show ContactForm pre-filled fields
User clicks "Request" → expand RequestForm with service options
User submits → validate → store in local state → confirmation message
```

## C4: Sequence Diagrams

### Flow 1: Basic Chat Interaction
```
User                    ChatFloatingIcon         ChatPanel           State
│                            │                      │                  │
│──click────────────────────▶│                      │                  │
│                            │──toggle shown────────▶                  │
│                            │                      │                  │
│──type message─────────────▶───────────────────────│                  │
│                            │                      │──add message─────▶
│                            │                      │                  │
│──see response◀─────────────◀──────────────────────│◀──return state───│
```

### Flow 2: Contact/Request Submission
```
User                    ChatPanel                RequestForm         State
│                           │                        │                  │
│──click "Contact/Request"─▶                         │                  │
│                           │──expand form───────────▶                  │
│                           │                        │                  │
│──fill fields─────────────▶────────────────────────│                  │
│                           │                        │──submit─────────▶
│                           │──confirmation◀─────────│◀──store data────│
│──see confirmation message─────────────────────────▶                  │
```

## SOLID Design Decisions

### S - Single Responsibility Principle
- **ChatFloatingIcon**: Only handles display and toggle click events
- **ChatMessages**: Only renders message list from provided data
- **ChatInput**: Only handles text input and send action
- **RequestForm**: Only handles request form display and submission
- **State management**: Centralized in App.tsx using React hooks (useState/useReducer)

### O - Open/Closed Principle
- ChatPanel accepts configuration props for:
  - `allowMessages: boolean` (enable/disable chat)
  - `allowRequests: boolean` (enable/disable request form)
  - `allowContact: boolean` (enable/disable contact form)
- QuickActions dynamically renders based on enabled features
- New message types added by extending message data structure only

### L - Liskov Substitution Principle
- Message types (user, bot, system) all implement same interface:
  ```typescript
  interface ChatMessage {
    id: string;
    type: 'user' | 'bot' | 'system';
    content: string;
    timestamp: number;
  }
  ```
- Any message type can be substituted in ChatMessages without behavior change
- Action handlers follow same signature: `(payload: ActionPayload) => void`

### I - Interface Segregation Principle
- Separate focused component interfaces:
  - `ChatInputProps`: { onSend: (text: string) => void; disabled?: boolean }
  - `ChatMessagesProps`: { messages: ChatMessage[] }
  - `RequestFormProps`: { onSubmit: (data: RequestData) => void; visible: boolean }
  - `FloatingIconProps`: { onClick: () => void; hasNotification?: boolean }
- Each component only receives props it actually uses

### D - Dependency Inversion Principle
- High-level chat logic (App.tsx) depends on abstract interfaces, not concrete implementations
- Component abstraction:
  ```typescript
  interface ChatBotFeature {
    type: 'chat' | 'contact' | 'request';
    enabled: boolean;
    handler: (data: any) => void;
  }
  ```
- State management uses abstract reducer pattern:
  ```typescript
  type ChatAction = 
    | { type: 'TOGGLE_VISIBILITY' }
    | { type: 'ADD_MESSAGE'; payload: ChatMessage }
    | { type: 'SUBMIT_REQUEST'; payload: RequestData }
    | { type: 'CLEAR_MESSAGES' }
  ```

## Implementation Details (using only known files)

### In src/App.tsx:
1. Add state management:
   - `isChatOpen: boolean`
   - `messages: ChatMessage[]`
   - `activeForm: 'none' | 'contact' | 'request'`

2. Add handlers:
   - `toggleChat()`: toggle isChatOpen
   - `addMessage(text)`: append to messages array
   - `submitRequest(data)`: store and show confirmation
   - `submitContact(data)`: store contact info

3. Render ChatBotWrapper at the end of App.tsx return:
   - Always render ChatFloatingIcon (fixed, bottom-right)
   - Conditionally render ChatPanel when isChatOpen is true
   - Use React portals or z-index for overlay behavior

### State Shape (in App.tsx):
```typescript
interface ChatState {
  isOpen: boolean;
  messages: ChatMessage[];
  activeForm: 'none' | 'contact' | 'request';
  unreadCount: number;
}
```

### Styling (in tailwind context):
- ChatFloatingIcon: `fixed bottom-6 right-6 z-50`
- ChatPanel: `fixed bottom-24 right-6 z-50 w-80 h-96`
- Overlay: `fixed inset-0 z-40 bg-black/20`

No external dependencies, package installations, or config file modifications required. All implementation stays within `src/App.tsx` and uses only React built-in hooks (useState, useCallback).