// ===== Greeting Component - TypeScript Conversion =====
// Steps taken to convert from JavaScript to TypeScript:
// 1. Changed file extension from .jsx to .tsx
// 2. Added Props interface to define component prop types
// 3. Added React.FC type annotation to function signature
// 4. Added explicit return type annotation

import React from 'react';

// Step 1: Define Props interface
// This interface defines what props the Greeting component accepts
// - name: string property that is required
interface GreetingProps {
  name: string;
}

// Step 2: Convert to functional component with TypeScript typing
// React.FC<GreetingProps> means:
//   - React.FC = React Functional Component
//   - <GreetingProps> = generic type parameter specifying the props type
// The function accepts destructured props with type annotation
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Step 3: Add return type annotation (JSX.Element)
  // This ensures the component returns valid JSX
  return <div>Hello, {name}!</div>;
};

export default Greeting;
