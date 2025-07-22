import { useState } from 'react';
import { useForgotPassword, useResetPassword, useVerfiyForgotpasswordOtp } from '@/api/auth';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routePath';
import { useDispatch } from 'react-redux';
import type { AxiosError } from 'axios';


interface ForgotPasswordCredentials {
    email: string;
}

interface ResetPasswordCredentials {
    token: string;
    newPassword: string;
    confirmPassword?: string; // if needed
}


interface forgotPasswordResponse {
    success: boolean;
    data: {
        token: string;
    };
}

interface requestVariablesInterface {
    email: string;
}

export const useForgotPasswordFlow = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState<string | null>(null);

    // Forgot Password
    const {
        mutateAsync: forgotPasswordMutation,
        isPending: isForgotPasswordLoading,
        error: forgotPasswordError,
        reset: resetForgotPassword
    } = useForgotPassword({
        onSuccess: (response: forgotPasswordResponse, requestVariables: requestVariablesInterface) => {
            const { success, data } = response

            if (success) {
                navigate(ROUTES.VERIFICATION.path, {
                    state: { email: requestVariables?.email, token: data?.token, key: 'FORGOTPASSWORD' }
                });
            }
            setError(null);
        },
        onError: (err: any) => {
            setError(err?.message || 'Failed to send reset email');
        }
    });

    const { mutateAsync: verifyOtp,
        isPending: isverifiingOtp,
        error: verifyOtpError
    } = useVerfiyForgotpasswordOtp({
        onSuccess: (response: any) => {
            const { success, data } = response;
            if (success && data) {
                navigate(ROUTES.RESETPASSWORD.path, { state: data });
                setError(null);
            }
        },
        onError: (error) => {
            console.log(error, verifyOtp)
            return error.status
        }
    })


    // Reset Password
    const {
        mutateAsync: resetPasswordMutation,
        isPending: isResetPasswordLoading,
        error: resetPasswordError,
        reset: resetResetPassword
    } = useResetPassword({
        onSuccess: (response) => {
            navigate(ROUTES.LOGIN.path);
            setError(null);
            return response
        },
        onError: (err: AxiosError) => {
            setError(err?.message || 'Failed to reset password');
            return err
        }
    });

    const forgotPasswordApi = async (credentials: ForgotPasswordCredentials): Promise<void> => {
        await forgotPasswordMutation(credentials);
    };

    const resetPassword = async (credentials: ResetPasswordCredentials): Promise<void> => {
        await resetPasswordMutation(credentials);
    };

    const clearError = (): void => {
        resetForgotPassword();
        resetResetPassword();
        setError(null);
    };

    const combinedError = error || forgotPasswordError || resetPasswordError || null;

    return {
        verifyOtp,
        isverifiingOtp,
        forgotPasswordApi,
        resetPassword,
        isForgotPasswordLoading,
        isResetPasswordLoading,
        forgotPasswordError,
        resetPasswordError,
        error: combinedError,
        clearError,
    };
};
