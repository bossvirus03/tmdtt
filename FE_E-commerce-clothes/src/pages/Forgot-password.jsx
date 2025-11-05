import React, { useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import Button from '../components/Button';
import LetterIcon from '../assets/Icon/LetterIcon';
import useForgotPassword from '../hooks/useForgotPassword';
import { useNavigate } from 'react-router-dom';

function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const intl = useIntl();
  const navigate = useNavigate();
  const { mutate: onForgotPassword, data, error: forgotError, isLoading: forgotLoading, isError } = useForgotPassword();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    onForgotPassword(
      { email },
      {
        onSuccess: () => {
          setSuccess(intl.formatMessage({ id: 'forgot.success', defaultMessage: 'Check your email for reset instructions.' }));
          setTimeout(() => {
            navigate('/login');
          }, 2000); // 2 seconds before redirect
        },
        onError: (err) => {
          setError(err?.response?.data?.message || intl.formatMessage({ id: 'forgot.error', defaultMessage: 'An error occurred. Please try again.' }));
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
            <FormattedMessage id="forgot.title" defaultMessage="Forgot Password" />
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <label className="text-gray-700 font-semibold">
            <FormattedMessage id="forgot.email_label" defaultMessage="Enter your email address" />
          </label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#003b95]"
            placeholder={intl.formatMessage({ id: 'forgot.email_placeholder', defaultMessage: 'example@email.com' })}
            required
          />
          <Button isPrimary type="submit" className="w-full mt-2" disabled={forgotLoading}>
            {forgotLoading ? (
              <FormattedMessage id="forgot.sending" defaultMessage="Sending..." />
            ) : (
              <FormattedMessage id="forgot.submit" defaultMessage="Send reset link" />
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
            {error}
          </div>
        )}
        {forgotError && (
          <div className="mt-4 text-red-500 font-semibold text-center">
            {forgotError?.response?.data?.message || intl.formatMessage({ id: 'forgot.error', defaultMessage: 'An error occurred. Please try again.' })}
          </div>
        )}
      </div>
    </div>
  );
}

export default ForgotPassword;
