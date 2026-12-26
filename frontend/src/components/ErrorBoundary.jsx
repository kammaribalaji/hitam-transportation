import { Component, createElement as h, ErrorInfo } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary] Caught render error:', error)
    console.error('[ErrorBoundary] Component stack:', info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return h(
      'div',
      {
        className: 'flex items-center justify-center min-h-screen bg-[#F8FAFC] p-6 text-center',
        role: 'alert',
      },
      h(
        'div',
        {
          className:
            'max-w-md w-full border border-red-200 bg-white rounded-2xl shadow-lg p-6',
        },
        h(
          'div',
          { className: 'flex items-center justify-center gap-2 mb-4' },
          h('div', {
            className: 'w-10 h-10 rounded-full bg-red-50 flex items-center justify-center',
          }),
          h(
            'p',
            { className: 'text-sm font-semibold text-gray-500 uppercase tracking-wide' },
            'Something went wrong'
          )
        ),
        h(
          'h2',
          { className: 'text-lg font-bold text-gray-900 mb-2' },
          'App crashed on this page'
        ),
        h(
          'p',
          { className: 'text-sm text-gray-600 mb-4 leading-relaxed' },
          'An unexpected error stopped the page from loading. Try refreshing. If it keeps happening, the transport office can check the logs.'
        ),
        process.env.NODE_ENV === 'development' && this.state.error
          ? h(
              'details',
              {
                className:
                  'mb-4 text-left border border-gray-200 rounded-xl bg-gray-50 p-3 text-xs font-mono text-gray-700 overflow-auto',
              },
              [
                h(
                  'summary',
                  { className: 'font-semibold cursor-pointer select-none text-gray-900 mb-2' },
                  'Dev error details'
                ),
                h(
                  'pre',
                  { className: 'whitespace-pre-wrap break-words' },
                  String(this.state.error)
                ),
              ]
            )
          : null,
        h(
          'button',
          {
            onClick: () => {
              this.setState({ hasError: false, error: null })
            },
            className:
              'w-full py-2.5 bg-[#40A047] hover:bg-[#2d7a33] text-white font-bold rounded-xl text-sm transition-all shadow-md',
          },
          'Try again'
        )
      )
    )
  }
}
