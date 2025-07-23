import { useResendOtp } from '@/api/auth';
import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';

export const useResendOtpFlow = () => {
    const {
        mutateAsync: resendOtpMutation,
        isPending: isResendOtpLoading,
        error: resendOtpError,
    } = useResendOtp();

    const [timeLeft, setTimeLeft] = useState(60);      // Time left in seconds
    const [canResend, setCanResend] = useState(true); // Whether resend is allowed

    // Countdown timer effect
    useEffect(() => {
        if (timeLeft <= 0) {
            setCanResend(true); // Enable resend when timer ends
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer); // Clean up interval on unmount
    }, [timeLeft]);

    // Resend OTP function
    const handleResendOtp = useCallback(async (token: string) => {
        if (!canResend || isResendOtpLoading) return;

        try {
            const response = await resendOtpMutation({ token });
            const { success, data, message } = response;
            if (success) {
                setTimeLeft(60);   // Start 60-second cooldown
                setCanResend(false);
                toast.success('Otp Re-sent to your mail.Please check and verify')
            }


            return response;
        } catch (error) {
            console.log(error)
            throw error; // Let the caller handle the error
        }
    }, [canResend, isResendOtpLoading, resendOtpMutation]);

    // Format timeLeft into mm:ss
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return {
        handleResendOtp,
        isResendOtpLoading,
        resendOtpError,
        canResend,
        timeLeft,
        formattedTimeLeft: formatTime(timeLeft),
        isTimerActive: timeLeft > 0,
    };
};
