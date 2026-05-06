# Impact Analysis: Techcommerce to Pre-Sales Consulting Rebrand with Chatbot

## Blast Radius Assessment

### Overview
This change involves:
1. Rebranding the application from "Techcommerce" to "Pre-Sales Consulting"
2. Adding a floating chatbot feature at the bottom-right corner

## Affected Files Analysis

### 1. `src/App.tsx` ⬆️ HIGH IMPACT
**Blast Radius Rationale**: This is the main application component that controls the entire UI structure. Changes here will affect:
- Global layout including the new floating chatbot button
- Any Techcommerce branding references in component composition
- Page-level routing or state management (if applicable)
- Integration point for all child components

**Specific Changes Required**:
- Replace all "Techcommerce" branding strings with "Pre-Sales Consulting"
- Add chatbot component import and placement at bottom-right
- Modify any existing header/footer content

### 2. `src/main.tsx` ⬆️ POTENTIAL HIGH IMPACT
**Blast Radius Rationale**: Entry point of the application. While typically minimal changes, it may require:
- New global state providers for chatbot functionality
- CSS imports for chatbot styling
- Environment variable updates for backend chatbot endpoint

### 3. `tailwind.config.js` ⬆️ MODERATE IMPACT
**Blast Radius Rationale**: Configuration may need updates for:
- Custom brand colors ("Pre-Sales Consulting" might have specific color palette)
- Possible animation utilities for chatbot entrance/exit
- Extended spacing or sizing for chatbot overlay

### 4. `vite.config.ts` 🔵 LOW IMPACT
**Blast Radius Rationale**: Typically unchanged unless:
- Environment variables need to be exposed for chatbot API keys
- Proxy configuration needed for chatbot backend service

### 5. Generated `package-lock.json` ⚫ NO DIRECT IMPACT
**Blast Radius Rationale**: Auto-generated file. Any new chatbot dependencies (e.g., `react-chatbot-kit`, `react-simple-chatbot`, or custom WebSocket client) will automatically update this file, but it requires no manual code changes.

### 6. Files Outside Blast Radius (No Changes Needed)
- `postcss.config.js` - Standard configuration, no brand or feature changes
- `eslint.config.js` - Linting rules unaffected
- `src/vite-env.d.ts` - Type declarations unchanged

## Implementation Dependencies

### Software/Service Dependencies for Chatbot
- **Frontend**: React chatbot library (e.g., `react-chatbot-kit`, `botpress-webchat`)
- **Backend** (if applicable): Chatbot service endpoint (Dialogflow, OpenAI, custom API)
- **Styling**: Tailwind overrides or custom CSS for floating position

### Environment Variables (New)
```
VITE_CHATBOT_ENABLED=true
VITE_CHATBOT_API_URL=https://api.presales-consulting.com/chat
VITE_CHATBOT_BRAND_COLOR=#0099FF
```

## Risk Mitigation

### Testing Requirements
1. **Visual Regression**: Ensure chatbot button doesn't overlap critical UI elements on various screen sizes
2. **Accessibility**: Botton-right floating button must have proper ARIA labels and keyboard navigation
3. **Responsive Design**: Test on mobile (the floating button may need to be smaller)
4. **Performance**: Chatbot should lazy-load to avoid blocking initial page render

### Rollback Strategy
- Feature flag `VITE_CHATBOT_ENABLED` for easy disable
- Keep old "Techcommerce" code in comments for quick revert
- Maintain separate branch for this feature

## Migration Timeline
1. **Phase 1** (Immediate): Update `src/App.tsx` - Rebrand content
2. **Phase 2** (Within sprint): Add chatbot package and implement in `App.tsx`
3. **Phase 3** (Before merge): Update `tailwind.config.js` with brand colors
4. **Phase 4** (Post-deployment): Monitor analytics for chatbot usage

## Key Files Summary
| File | Impact Level | Action Required |
|------|-------------|-----------------|
| `src/App.tsx` | HIGH | Rebrand + chatbot integration |
| `src/main.tsx` | HIGH | Add providers/styles |
| `tailwind.config.js` | MODERATE | Brand colors |
| `vite.config.ts` | LOW | Env/proxy config |
| `package-lock.json` | NONE | Auto-updated |
| Other files | NONE | No changes needed |