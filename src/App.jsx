import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🚀 React + Vite + Tailwind v4
          </h1>
          <p className="text-lg text-gray-600">
            Welcome to your new React project with Tailwind CSS v4!
          </p>
        </header>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Fast Development</h3>
              <p className="text-gray-600">Vite provides lightning-fast hot module replacement and build times.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Tailwind CSS v4</h3>
              <p className="text-gray-600">The latest version of Tailwind CSS with improved performance and features.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">⚛️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">React 18</h3>
              <p className="text-gray-600">Built with the latest React features and best practices.</p>
            </div>
          </div>

          {/* Interactive Counter */}
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Interactive Counter</h2>
            <div className="flex items-center justify-center space-x-4 mb-6">
              <button
                onClick={() => setCount(count - 1)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                -
              </button>
              <span className="text-4xl font-bold text-gray-800 min-w-[80px]">
                {count}
              </span>
              <button
                onClick={() => setCount(count + 1)}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
              >
                +
              </button>
            </div>
            <button
              onClick={() => setCount(0)}
              className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
              Reset
            </button>
          </div>

          {/* Status Bar */}
          <div className="mt-8 bg-white rounded-lg shadow-lg p-4">
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span>Status: Ready</span>
              <span>Count: {count}</span>
              <span>Time: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
