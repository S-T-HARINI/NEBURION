'use client';

import React from 'react';
import { WebGLFallback } from '@/components/ui/WebGLFallback';

interface State {
  hasError: boolean;
}

export class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error handled via accessible WebGL fallback view
  }

  render() {
    if (this.state.hasError) {
      return (
        <WebGLFallback
          title="3D Scene Encountered a Rendering Error"
          description="WebGL context creation or shader compilation failed on this device. All astronomical records, labs, and simulations remain accessible."
        />
      );
    }
    return this.props.children;
  }
}
