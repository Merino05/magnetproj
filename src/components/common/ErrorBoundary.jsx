import { Component } from 'react';
import { RotateCcw } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {}

  handleReset = () => {
    this.setState({ hasError: false });
    if (typeof this.props.onReset === 'function') {
      this.props.onReset();
    } else {
      window.location.assign('/');
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 py-16 text-center text-ink"
          role="alert"
        >
          <div className="w-full max-w-md border border-line bg-surface p-8">
            <h1 className="text-xl font-bold text-ink">
              مشکلی در نمایش این بخش پیش آمد
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              لطفاً صفحه را بازنشانی کنید یا به صفحه اصلی فروشگاه بازگردید.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex min-h-[44px] items-center gap-2 bg-btn px-5 py-2.5 text-sm font-medium text-btn-fg transition-colors hover:bg-btn-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>بازگشت به صفحه اصلی</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
