# Code Style Guide

This document outlines the coding standards and conventions used in the OceanData project.

## TypeScript Standards

### Type Definitions
- Always define types for function parameters and return values
- Use interfaces for object shapes
- Use type aliases for unions and primitives

```typescript
interface OceanData {
  temperature: number;
  salinity: number;
  depth: number;
}

type DataStatus = 'loading' | 'success' | 'error';
```

### Variables
- Use `const` by default, `let` when reassignment is needed
- Avoid `var`
- Use descriptive names in camelCase

```typescript
const oceanTemperature = 25.5;
let currentDepth = 0;
```

## React Components

### Functional Components
- Always use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks

```typescript
interface ComponentProps {
  title: string;
  onLoad?: () => void;
}

const MyComponent: React.FC<ComponentProps> = ({ title, onLoad }) => {
  // Component logic
};
```

### Naming Conventions
- Component files: PascalCase (e.g., `OceanChart.tsx`)
- Hook files: camelCase with "use" prefix (e.g., `useOceanData.ts`)
- Utility files: camelCase (e.g., `formatData.ts`)

## File Organization

```
src/
├── components/        # React components
│   ├── ui/           # Reusable UI components
│   ├── sections/     # Page sections
│   └── layout/       # Layout components
├── hooks/            # Custom React hooks
├── services/         # API and external services
├── utils/            # Utility functions
├── contexts/         # React Context
├── pages/            # Page components
├── lib/              # Library functions
└── types/            # TypeScript type definitions
```

## Comments and Documentation

### JSDoc Comments
Add JSDoc comments for functions, complex logic, and public APIs:

```typescript
/**
 * Calculates ocean temperature at a given depth
 * @param depth - Depth in meters
 * @returns Temperature in Celsius
 */
function getTemperatureAtDepth(depth: number): number {
  // Implementation
}
```

### Inline Comments
- Use sparingly for complex logic
- Explain "why" not "what"
- Keep comments updated with code changes

```typescript
// Reduce temperature by 1°C per 100m depth (approximate)
const adjustedTemp = baseTemp - (depth / 100);
```

## Import Statements

Organize imports in this order:
1. External libraries
2. Internal components
3. Utilities and hooks
4. Types

```typescript
import React from 'react';
import { gsap } from 'gsap';

import OceanChart from '@/components/OceanChart';
import { useOceanData } from '@/hooks/useOceanData';
import { formatTemperature } from '@/utils/formatting';
import type { OceanData } from '@/types/ocean';
```

## Error Handling

- Always handle errors explicitly
- Use try-catch for async operations
- Return meaningful error messages

```typescript
try {
  const data = await fetchOceanData();
} catch (error) {
  console.error('Failed to fetch ocean data:', error);
  // Handle error appropriately
}
```

## Performance

- Use `React.memo` for expensive components
- Implement code splitting for large features
- Optimize renders with proper dependencies in hooks
- Lazy load 3D visualizations

```typescript
const ExpensiveComponent = React.memo(({ data }) => {
  // Component
});
```

## Testing

- Write tests for complex logic
- Name test files with `.test.ts` or `.spec.ts` suffix
- Test user interactions and edge cases

## Accessibility

- Use semantic HTML elements
- Include ARIA labels where necessary
- Ensure keyboard navigation support
- Test with screen readers

## CSS/Tailwind

- Use Tailwind CSS classes for styling
- Avoid inline styles
- Use custom CSS only when necessary
- Maintain consistency with existing styles

```typescript
<div className="flex items-center justify-between gap-4 p-6">
  {/* Content */}
</div>
```

## Constants

Define constants at the top of files:

```typescript
const MAX_DEPTH = 11000; // Mariana Trench
const TEMPERATURE_THRESHOLD = 20;
const API_TIMEOUT = 5000; // milliseconds
```

## Formatting

- Use 2-space indentation
- Keep lines under 100 characters when possible
- Use semicolons
- Format with Prettier (if configured)

---

**Remember:** Good code is readable code. When in doubt, prioritize clarity over cleverness.
