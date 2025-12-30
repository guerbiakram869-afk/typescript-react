// ===== Counter Component - TypeScript Conversion =====
// Steps taken to convert from JavaScript to TypeScript:
// 1. Changed file extension from .jsx to .tsx
// 2. Added State interface to define component state types
// 3. Added type annotations to class inheritance: Component<Props, State>
// 4. Added type annotations to event handlers
// 5. Added explicit return type to render method

import React, { Component } from 'react';

// Step 1: Define State interface
// This interface defines the shape of the component's internal state
// - count: number property representing the counter value
interface CounterState {
  count: number;
}

// Step 2: Define Props interface (empty in this case but good practice)
// This would contain any props if the component accepted them
interface CounterProps {}

// Step 3: Convert class component to TypeScript
// Component<CounterProps, CounterState> means:
//   - CounterProps = interface for incoming props (none in this case)
//   - CounterState = interface for internal state
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Initialize state with proper type
  // TypeScript infers state type from the State interface
  state: CounterState = {
    count: 0,
  };

  // Step 5: Add type annotation to event handler method
  // () => void means the method takes no parameters and returns nothing
  // Arrow function ensures 'this' context is maintained
  increment = (): void => {
    // Use this.state and this.setState with type safety
    // TypeScript ensures we're only setting valid state properties
    this.setState({ count: this.state.count + 1 });
  };

  // Step 6: Add return type annotation to render method
  // JSX.Element is the TypeScript type for JSX return values
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
