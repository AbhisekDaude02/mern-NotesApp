import React from 'react'

const RateLimiting = () => {
  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-6">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          ⚡ Rate Limiting
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          To protect our servers, each user can only make{" "}
          <span className="font-semibold text-indigo-600">100 requests</span> per
          hour. If you exceed this limit, further requests will be blocked until
          the next reset window.
        </p>

        <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Requests Used</p>
            <p className="text-lg font-semibold text-indigo-700 dark:text-indigo-300">
              42 / 100
            </p>
          </div>
          <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div className="h-2 bg-indigo-600 rounded-full w-[42%]"></div>
          </div>
        </div>

      </div>
    </div>
    </>
  )
}

export default RateLimiting