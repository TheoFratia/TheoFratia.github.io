import { Component } from "react";

/** Masque un élément facultatif qui ne peut pas s'afficher. */
class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}

export default ErrorBoundary;
