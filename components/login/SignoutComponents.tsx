"use client"
import { signOut } from "next-auth/react";
import Link from "next/link";

export default function SignoutComponets(){
    return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="bg-gray-900 border border-gray-700 shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-white mb-6">See You Soon 👋</h1>
        <p className="text-gray-400 mb-6">
          You are currently signed in. Click below to log out.
        </p>

        <button
          onClick={() => signOut()}
          className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white py-3 px-4 rounded-xl shadow-md transition duration-300"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M18 9l3 3m0 0l-3 3m3-3H9"
            />
          </svg>
          <span className="font-medium">Sign Out</span>
        </button>

        <p className="text-gray-500 text-sm mt-6">
          Changed your mind?{" "}
          <Link href="/dashboard" className="text-blue-400 hover:underline">
            Go back to dashboard
          </Link>
        </p>
      </div>
    </div>
  );
}