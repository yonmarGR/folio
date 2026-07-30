'use client'

import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { HomeModernIcon, ArrowLeftIcon, ClockIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";

const NotFoundClient = () => {
    const [countdown, setCountdown] = useState(5);
    const { t } = useLanguage()
    

    useEffect(() => {
        if (countdown <= 0) {
            handleRedirect();
            return;
        }

        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
    }, [countdown]);

    const handleRedirect = () => {
        window.location.replace('/');
    };

    const handleGoBack = () => {
        window.history.back();
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-background to-muted p-4">
            <div className="max-w-md w-full text-center space-y-6">
                <div className="space-y-4">
                    <div className="inline-flex items-center justify-center rounded-lg bg-destructive/10 p-4">
                        <ExclamationTriangleIcon className="h-28 w-28" />
                    </div>
                    <h1 className="text-6xl font-bold tracking-tight">404</h1>
                    <h2 className="text-2xl font-semibold tracking-tight">{t('notFound.title')}</h2>
                    <p className="text-muted-foreground">
                        {t('notFound.description')}
                    </p>
                </div>

                <div className='flex flex-col md:flex-row justify-center gap-4'>
                    <button
                        onClick={handleGoBack}
                        className='bg-secondary inline-flex items-center justify-center w-full md:w-auto text-white px-8 py-3 rounded-lg hover:bg-secondary/70 transition-colors'
                        aria-label="Go back to previous page"
                    >
                        <ArrowLeftIcon className="h-4 w-4 mr-2" />
                        {t('notFound.back')}
                    </button>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-2">
                    <p className="text-sm text-muted-foreground">
                        {t('notFound.message')} {countdown}
                    </p>
                    <ClockIcon className="h-4 w-4" />
                </div>

            </div>
        </div>
    );
};

export default NotFoundClient;
