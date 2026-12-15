'use client';
import { Component, type ReactNode } from 'react';

type Props = { children: ReactNode; onError: () => void };

/** Any render / shader / context error leaves the static hero visual in place. */
export default class Hero3dBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
