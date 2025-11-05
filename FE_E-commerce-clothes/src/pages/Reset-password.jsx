import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FormattedMessage, useIntl } from 'react-intl';
import Button from '../components/Button';
import LetterIcon from '../assets/Icon/LetterIcon';
import EyeIcon from '../assets/Icon/EyeIcon';
import EyeSlashIcon from '../assets/Icon/EyeSlashIcon';
import useResetPassword from '../hooks/useResetPassword';

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const intl = useIntl();
  const navigate = useNavigate();

  const { mutate: onResetPassword, data, error: resetError, isLoading: resetLoading, isError } = useResetPassword();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!token) {
      setError(intl.formatMessage({ id: 'reset.token_missing', defaultMessage: 'Invalid or missing token.' }));
      return;
    }
    if (newPassword !== confirmPassword) {
      setError(intl.formatMessage({ id: 'reset.password_mismatch', defaultMessage: 'Passwords do not match.' }));
      return;
    }
    onResetPassword(
      { token, newPassword },
      {
        onSuccess: () => {
          setSuccess(intl.formatMessage({ id: 'reset.success', defaultMessage: 'Password reset successfully! Redirecting to login...' }));
          setTimeout(() => {
            navigate('/login');
          }, 2000);
        },
        onError: (err) => {
          setError(err?.response?.data?.message || intl.formatMessage({ id: 'reset.error', defaultMessage: 'An error occurred. Please try again.' }));
        },
      }
    );
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f6f0f0]">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-[400px] flex flex-col items-center">
        <div className="flex items-center gap-2 mb-6">
          <LetterIcon />
          <h2 className="text-2xl font-bold ">
            <FormattedMessage id="reset.title" defaultMessage="Reset Password" />
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <label className="text-gray-700 font-semibold">
            <FormattedMessage id="reset.new_password_label" defaultMessage="New Password" />
          </label>
          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#003b95] pr-10"
              placeholder={intl.formatMessage({ id: 'reset.new_password_placeholder', defaultMessage: 'Enter new password' })}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
              tabIndex={-1}
              onClick={() => setShowNewPassword((prev) => !prev)}
            >
              {showNewPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </div>
          <label className="text-gray-700 font-semibold">
            <FormattedMessage id="reset.confirm_password_label" defaultMessage="Confirm New Password" />
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#003b95] pr-10"
              placeholder={intl.formatMessage({ id: 'reset.confirm_password_placeholder', defaultMessage: 'Re-enter new password' })}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
              tabIndex={-1}
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </div>
          <Button isPrimary type="submit" className="w-full mt-2" disabled={resetLoading}>
            {resetLoading ? (
              <FormattedMessage id="reset.sending" defaultMessage="Resetting..." />
            ) : (
              <FormattedMessage id="reset.submit" defaultMessage="Reset Password" />
            )}
          </Button>
        </form>
        {success && (
          <div className="mt-4 text-green-600 font-semibold text-center animate-pulse">
            {success}
          </div>
        )}
        {error && (
          <div className="mt-4 text-red-500 font-semibold text-center">
            {resetError?.response?.data?.message || intl.formatMessage({ id: 'reset.error', defaultMessage: 'An error occurred. Please try again.' })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
