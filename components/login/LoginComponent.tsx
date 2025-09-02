"use client";
import { signIn } from "next-auth/react";

export default function signInComponent() {
    return(
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="bg-gray-900 border border-gray-700 shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-white mb-6">Welcome Back 👋</h1>
        <p className="text-gray-400 mb-6">Sign in to continue to your account</p>

        {/* GitHub Button */}
        <button
          onClick={() => signIn("github")}
          className="w-full flex items-center justify-center gap-3 bg-gray-800 hover:bg-gray-700 text-white py-3 px-4 rounded-xl shadow-md transition duration-300 mb-4"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path
              fillRule="evenodd"
              d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.84 10.94c.57.1.78-.25.78-.55 0-.27-.01-1-.02-1.96-3.19.69-3.87-1.54-3.87-1.54-.52-1.32-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.72-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.3 1.18-3.11-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.85 1.18 3.11 0 4.42-2.69 5.4-5.25 5.68.41.36.77 1.09.77 2.2 0 1.59-.01 2.87-.01 3.26 0 .3.21.65.79.54A11.5 11.5 0 0 0 23.5 12c0-6.35-5.15-11.5-11.5-11.5Z"
              clipRule="evenodd"
            />
          </svg>
          <span className="font-medium">Sign in with GitHub</span>
        </button>

        {/* Google Button */}
        <button
          onClick={() => signIn("google")}
          className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white py-3 px-4 rounded-xl shadow-md transition duration-300"
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFC107"
              d="M43.611 20.083H42V20H24v8h11.303C34.182 32.329 29.548 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.691 6.345 29.627 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20c0-1.341-.138-2.651-.389-3.917z"
            />
            <path
              fill="#FF3D00"
              d="M6.306 14.691l6.571 4.819C14.655 16.108 18.961 14 24 14c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.691 6.345 29.627 4 24 4c-7.796 0-14.443 4.416-17.694 10.691z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.421 0 10.305-2.082 13.987-5.482l-6.476-5.363C29.332 34.877 26.799 36 24 36c-5.529 0-10.152-3.659-11.828-8.719l-6.548 5.045C8.338 39.556 15.65 44 24 44z"
            />
            <path
              fill="#1976D2"
              d="M43.611 20.083H42V20H24v8h11.303c-.834 2.659-2.508 4.849-4.716 6.396l.003-.001 6.476 5.363C34.795 41.079 39.556 44 44 44c8.954 0 20-8.954 20-20 0-1.341-.138-2.651-.389-3.917z"
            />
          </svg>
          <span className="font-medium">Sign in with Google</span>
        </button>

        <p className="text-gray-500 text-sm mt-6">
          Don’t have an account?{" "}
          <a href="#" className="text-blue-400 hover:underline">
            Create one
          </a>
        </p>
      </div>
    </div>
  );
}