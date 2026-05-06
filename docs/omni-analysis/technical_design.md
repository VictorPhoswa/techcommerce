# Technical Design: Techcommerce to Pre-Sales Consulting Rebrand with Chat Bot

## C1 - System Context

```mermaid
graph TD
    User[End User] -->|Visits| App[Pre-Sales Consulting Application]
    App -->|Uses| ExternalStyles[Tailwind CSS]
    User -->|Interacts with| ChatBot[Floating Chat Bot]
    
    style App fill:#4A90D9,color:#fff
    style ChatBot fill:#2ECC71,color:#fff
    style User fill:#F39C12,color:#fff
```

The system is a React-based single-page application (SPA) built with Vite. It transforms from Techcommerce to Pre-Sales Consulting while adding a floating chat widget.

## C2 - Container Architecture

```mermaid
graph LR
    subgraph "Frontend Application"
        Main[main.tsx<br/>Entry Point]
        App[App.tsx<br/>Root Component]
        Components[React Components]
        Tailwind[Tailwind Config<br/>tailwind.config.js]
    end
    
    Main --> App
    App --> Components
    Components --> Tailwind
    
    style Main fill:#E74C3C,color:#fff
    style App fill:#3498DB,color:#fff
    style Components fill:#9B59B6,color:#fff
    style Tailwind fill:#1ABC9C,color:#fff
```

### Container Responsibilities:
| Container | File | Role |
|-----------|------|------|
| Entry Point | `src/main.tsx` | ReactDOM initialization |
| Root Component | `src/App.tsx` | Layout orchestration |
| Styling System | `tailwind.config.js` | Design tokens & presets |
| Build System | `vite.config.ts` | Module bundling & dev server |
| Linting | `eslint.config.js` | Code quality enforcement |

## C3 - Component Design

```mermaid
graph TD
    subgraph "Component Tree"
        A[App.tsx] --> B[Header]
        A --> C[MainContent]
        A --> D[Footer]
        A --> E[ChatBot]
        
        B --> B1[Logo & Branding]
        C --> C1[Consulting Services]
        D --> D1[Contact Info]
        E --> E1[Chat Button]
        E --> E2[Chat Dialog]
    end
    
    style A fill:#2C3E50,color:#fff
    style E fill:#27AE60,color:#fff
    style B fill:#8E44AD,color:#fff
    style C fill:#2980B9,color:#fff
    style D fill:#D35400,color:#fff
```

### Proposed Component Structure (to be added):
```typescript
// ChatBot.tsx - Floating chat component
interface ChatBotProps {
  position: 'bottom-right' | 'bottom-left';
  initialMessage: string;
}
```

## C4 - Code Implementation Details

### Changes required in known files:

**1. `src/App.tsx` - Main rebranding and chat bot integration**
```typescript
// Current: import TechCommerceContent from './components/TechCommerceContent';
// New: Add ChatBot component and rebranded content
import ChatBot from './components/ChatBot';

function App() {
  return (
    <div className="pre-sales-consulting">
      <Header />
      <Services />
      <CaseStudies />
      <ContactForm />
      <ChatBot position="bottom-right" />
    </div>
  );
}
```

**2. `tailwind.config.js` - Brand color update**
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'consulting': {
          50: '#f0f9ff',
          500: '#0ea5e9', // Professional blue
          900: '#0c4a6e',
        },
        'chat': {
          primary: '#6366f1', // Indigo for chat
        }
      }
    }
  }
}
```

## SOLID Design Decisions

| Principle | Decision | Rationale |
|-----------|----------|-----------|
| **S**ingle Responsibility | ChatBot isolated in own component | Separate concerns from main app logic |
| **O**pen/Closed | ChatBot accepts `position` prop | Extensible without modifying component |
| **L**iskov Substitution | All components use same data shape | Services, CaseStudies accept shared interface |
| **I**nterface Segregation | ChatBot has minimal props (`position`, `message`) | No mandatory configuration burden |
| **D**ependency Inversion | Components consume from abstract service layer | Chat logic decoupled from UI |

## Implementation Roadmap

### Phase 1: Rebrand Core (Estimated: 1 day)
1. Update `src/App.tsx` - Replace commerce content with consulting layout
2. Modify `tailwind.config.js` - Apply consulting color palette
3. Update `postcss.config.js` - Ensure PostCSS compatibility

### Phase 2: Chat Bot Feature (Estimated: 2 days)
1. Create `src/components/ChatBot.tsx`
2. Add floating button with z-index management
3. Implement chat dialog with basic messaging
4. Style using Tailwind `chat` custom colors

### Phase 3: Polish & Integration (Estimated: 1 day)
1. Add `vite-env.d.ts` type declarations for new components
2. Update ESLint rules in `eslint.config.js` for new patterns
3. Test responsive behavior across devices

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Chat bot interferes with existing layout | Use `fixed bottom-4 right-4` with `z-50` |
| Brand mismatch between old/new | Create shared design tokens in `tailwind.config.js` |
| Bundle size increase from chat library | Use lightweight custom solution vs. heavy library |