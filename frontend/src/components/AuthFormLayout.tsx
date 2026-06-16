import React from 'react';
import { Link } from 'react-router-dom';

interface AuthFormLayoutProps {
  title: string;
  subtitle: string;
  error: string;
  loading: boolean;
  submitText: string;
  bottomLinkText: string;
  bottomLinkTo: string;
  bottomLinkLabel: string;
  onSubmit: (e: React.FormEvent) => void;
  children: React.ReactNode;
}

const AuthFormLayout: React.FC<AuthFormLayoutProps> = ({
  title,
  subtitle,
  error,
  loading,
  submitText,
  bottomLinkText,
  bottomLinkTo,
  bottomLinkLabel,
  onSubmit,
  children,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-primary-100">
            <span className="text-2xl">🥚</span>
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {title}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {subtitle}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={onSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            {children}
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="text-sm text-red-700">{error}</div>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                submitText
              )}
            </button>
          </div>

          <div className="text-center">
            <span className="text-sm text-gray-600">
              {bottomLinkText}{' '}
              <Link
                to={bottomLinkTo}
                className="font-medium text-primary-600 hover:text-primary-500"
              >
                {bottomLinkLabel}
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AuthFormLayout;
