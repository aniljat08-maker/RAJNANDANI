import { Component, ReactNode, Suspense } from "react";

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

export default function Safe3D({ fallback, children }: { fallback: ReactNode; children: ReactNode }) {
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={<div className="h-full animate-pulse rounded-xl bg-white/10" aria-label="Loading 3D" />}>
        {children}
      </Suspense>
    </Boundary>
  );
}
