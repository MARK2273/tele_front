import { useState } from 'react';
import { useForgotPassword, useResetPassword, useVerfiyForgotPasswordOtp } from '@/api/auth';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import type { AxiosError } from 'axios';
import type { ErrorResponse, ForgotPasswordCredentials, ForgotPasswordResponse, OTPRequest, ResetPasswordCredentials } from '../types';
import { showError } from '@/helper';


export const useForgotPasswordFlow = () => {
    const navigate = useNavigate();
    const [error, setError] = useState<string | null>(null);

    // Forgot Password
    const {
        mutateAsync: forgotPasswordMutation,
        isPending: isForgotPasswordLoading,
        error: forgotPasswordError,
        reset: resetForgotPassword
    } = useForgotPassword();

    const {
        mutateAsync: verifyOtpMutation,
        isPending: isVerifiingOtp,
        error: verifyOtpError
    } = useVerfiyForgotPasswordOtp();

    // Reset Password
    const {
        mutateAsync: resetPasswordMutation,
        isPending: isResetPasswordLoading,
        error: resetPasswordError,
        reset: resetResetPassword
    } = useResetPassword();

    const forgotPasswordApi = async (credentials: ForgotPasswordCredentials): Promise<void> => {
        try {
            setError(null);
            const response = await forgotPasswordMutation(credentials);
            const { success, data, message } = response as ForgotPasswordResponse;

            if (success && data) {
                toast.success('Reset OTP sent to your email.');
                navigate(ROUTES.VERIFICATION.path, {
                    state: {
                        email: credentials.email,
                        token: data?.token,
                        key: 'FORGOTPASSWORD'
                    }
                });
                setError(null);
            } else {
                setError(message || 'Failed to send reset OTP');
            }
        } catch (error: any) {
            showError(error as AxiosError<ErrorResponse>)
            throw error;
        }
    };

    const verifyOtp = async (otpData: OTPRequest): Promise<void> => {
        try {
            const response = await verifyOtpMutation(otpData);
            const { success, data, message } = response;

            if (success && data) {
                navigate(ROUTES.RESETPASSWORD.path, { state: data });
                setError(null);
            } else {
                setError(message || 'OTP verification failed');
            }
        } catch (error: any) {
            showError(error as AxiosError<ErrorResponse>)
            throw error;
        }
    };

    const resetPassword = async (credentials: ResetPasswordCredentials): Promise<void> => {
        try {
            setError(null);
            const response = await resetPasswordMutation(credentials);
            const { success, data, message } = response;

            if (success && data) {
                toast.success('Password reset successfully');
                navigate(ROUTES.PASSWORDCHANGED.path);
                setError(null);
            } else {
                setError(message || 'Password reset failed');
            }
        } catch (error) {
            showError(error as AxiosError<ErrorResponse>)
            throw error;
        }
    };

    const clearError = (): void => {
        resetForgotPassword();
        resetResetPassword();
        setError(null);
    };

    const combinedError = error || forgotPasswordError || resetPasswordError || verifyOtpError || null;

    return {
        // Actions
        forgotPasswordApi,
        verifyOtp,
        resetPassword,

        // Loading states
        isForgotPasswordLoading,
        isVerifiingOtp,
        isResetPasswordLoading,

        // Error states
        error: combinedError,
        forgotPasswordError: forgotPasswordError || null,
        verifyOtpError: verifyOtpError || null,
        resetPasswordError: resetPasswordError || null,

        // Utilities
        clearError,
    };
};