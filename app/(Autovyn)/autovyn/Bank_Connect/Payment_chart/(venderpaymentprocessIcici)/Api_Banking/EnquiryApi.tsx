import { useCurrentUser } from '@/app/hooks/use-current-user';
import axios from 'axios';
import React, { useContext, useState } from 'react';

const ApiExplorer = ({ Auth, open, setOpen }: any) => {
    const [inputValue, setInputValue] = useState('');
    const [response, setResponse] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<any>(null);
    const baseUrl = process.env.NEXT_PUBLIC_URL_BANK;
    const user: any = useCurrentUser();
    const callApi = async () => {
        try {
            if (!inputValue.trim()) {
                setError('Please enter a value');
                return;
            }

            setLoading(true);
            setError(null);
            setResponse(null);

            const result = await axios.post(
                `${baseUrl}/vendorpayprocess/EnquiryForAcntId`,
                {
                    Acnt_id: inputValue,
                },
                {
                    headers: {
                        compcode: user?.Comp_Code,
                        authorization111: Auth.ABCD,
                    },
                }
            );
            setResponse(result.data);
        } catch (err: any) {
            setError(err.response.data);
        } finally {
            setLoading(false);
        }
    };
    const handleKeyPress = (e: any) => {
        if (e.key === 'Enter') {
            callApi();
        }
    };

    const renderJsonValue = (value: any, level = 0) => {
        const indent = level * 20;

        if (value === null) {
            return <span className="text-grey">null</span>;
        }

        if (typeof value === 'boolean') {
            return <span className="text-yellow">{value.toString()}</span>;
        }

        if (typeof value === 'number') {
            return <span className="text-green">{value}</span>;
        }

        if (typeof value === 'string') {
            return <span className="text-primary">"{value}"</span>;
        }

        if (Array.isArray(value)) {
            return (
                <div>
                    <span className="text-aaa">[</span>
                    {value.map((item, index) => (
                        <div key={index} style={{ marginLeft: `${indent + 20}px` }}>
                            {renderJsonValue(item, level + 1)}
                            {index < value.length - 1 && <span className="text-aaa">,</span>}
                        </div>
                    ))}
                    <div style={{ marginLeft: `${indent}px` }}>
                        <span className="text-aaa">]</span>
                    </div>
                </div>
            );
        }

        if (typeof value === 'object') {
            return (
                <div>
                    <span className="text-aaa">{'{'}</span>
                    {Object.entries(value).map(([objKey, objValue], index, array) => (
                        <div key={objKey} style={{ marginLeft: `${indent + 20}px` }}>
                            <span className="text-b600">"{objKey}"</span>
                            <span className="text-aaa">: </span>
                            {renderJsonValue(objValue, level + 1)}
                            {index < array.length - 1 && <span className="text-aaa">,</span>}
                        </div>
                    ))}
                    <div style={{ marginLeft: `${indent}px` }}>
                        <span className="text-aaa">{'}'}</span>
                    </div>
                </div>
            );
        }

        return <span>{String(value)}</span>;
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(JSON.stringify(response, null, 2));
        } catch (err) {
            const textArea = document.createElement('textarea');
            textArea.value = JSON.stringify(response, null, 2);
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
        }
    };

    const resetModal = () => {
        setInputValue('');
        setResponse(null);
        setError(null);
        setLoading(false);
    };

    const handleClose = () => {
        resetModal();
        setOpen(false);
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Blurred Background Overlay */}
            <div
                className="absolute inset-0 bg-black/30 backdrop-blur-md"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-xl shadow-darkshadow bg-white border border-off">

                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-off bg-tansparent">
                    <h2 className="text-2xl font-bold text-black">
                        Direct Enquiry by Acnt_id
                    </h2>
                    <div className="flex gap-2">
                        <button
                            onClick={resetModal}
                            className="px-4 py-2 rounded-lg text-sm font-medium text-grey hover:text-aaa hover:bg-off transition-colors"
                        >
                            Reset
                        </button>
                        <button
                            onClick={handleClose}
                            className="p-2 rounded-lg text-grey hover:text-exit hover:bg-off transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">

                    {/* Input Section */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-3 text-aaa">
                            Enter your Acnt_id to send in API request body:
                        </label>
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={handleKeyPress}
                                className="flex-1 px-4 py-3 rounded-lg border border-off bg-white text-black focus:outline-none focus:ring-2 focus:border-primary focus:ring-primary/20 transition-all"
                                placeholder="Enter your Acnt_id here..."
                            />
                            <button
                                onClick={callApi}
                                disabled={loading}
                                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${loading
                                    ? 'bg-grey text-white cursor-not-allowed'
                                    : 'bg-primary hover:bg-b600 text-white shadow-signUp hover:shadow-darkshadow'
                                    }`}
                            >
                                {loading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                        Loading...
                                    </div>
                                ) : (
                                    'Send Request'
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Error Display */}
                    {error && (
                        <div className="bg-exit/10 border border-exit/30 rounded-lg p-4 mb-6 animate-pulse-1s">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-exit" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                </svg>
                                <span className="text-exit font-medium">Error</span>
                            </div>
                            <div className="bg-white rounded-lg p-4 overflow-auto max-h-96 border border-off">
                                <pre className="bg-gray-50 dark:bg-gray-900 p-2 rounded-md mt-1 overflow-auto">
                                    {JSON.stringify(error, null, 2)}
                                </pre>
                            </div>
                        </div>
                    )}

                    {/* Response Display */}
                    {response && (
                        <div className="bg-off rounded-lg p-6 border border-off animate-pulse-1s">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-semibold text-black flex items-center gap-2">
                                    <svg className="w-5 h-5 text-save" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    API Response
                                </h2>
                                <div className="flex gap-2">
                                    <span className="px-3 py-1 bg-save/20 text-save text-sm rounded-full">
                                        Success
                                    </span>
                                    <button
                                        onClick={copyToClipboard}
                                        className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full hover:bg-primary/30 transition-colors"
                                    >
                                        Copy JSON
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg p-4 overflow-auto max-h-96 border border-off">
                                <pre className="bg-gray-50 dark:bg-gray-900 p-2 rounded-md mt-1 overflow-auto">
                                    {JSON.stringify(response, null, 2)}
                                </pre>
                            </div>

                            {/* Response Stats */}
                            <div className="mt-4 flex flex-wrap gap-4 text-sm text-body-color">
                                <span className="px-2 py-1 bg-white rounded border border-off">
                                    Type: {Array.isArray(response) ? 'Array' : typeof response}
                                </span>
                                {Array.isArray(response) && (
                                    <span className="px-2 py-1 bg-white rounded border border-off">
                                        Length: {response.length}
                                    </span>
                                )}
                                {typeof response === 'object' && !Array.isArray(response) && (
                                    <span className="px-2 py-1 bg-white rounded border border-off">
                                        Keys: {Object.keys(response).length}
                                    </span>
                                )}
                                <span className="px-2 py-1 bg-white rounded border border-off">
                                    Size: {JSON.stringify(response).length} chars
                                </span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ApiExplorer;