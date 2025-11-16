// app/payments/page.tsx - Enhanced responsive version
"use client";
import useSWR from "swr";
import { useState } from "react";
import Card from "../../components/Card";

const fetcher = (u: string) => fetch(u).then(r => r.json());

export default function PaymentsPage() {
    const { data, mutate } = useSWR("/api/payments", fetcher);
    const [amount, setAmount] = useState(1500);

    async function pay() {
        const upi = `upi://pay?pa=example@upi&pn=BonyStarSociety&am=${amount}&tn=Maintenance`;
        window.open(upi, "_blank");

        await fetch("/api/payments", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount, note: "Maintenance" })
        });
        mutate();
    }

    const totalPaid = data?.reduce((sum: number, payment: any) => sum + payment.amount, 0) || 0;

    return (
        <div className="pt-32 lg:pt-28 space-y-6 px-4 sm:px-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-green-500 bg-clip-text text-transparent">
                    Payments
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Secure and convenient payment management
                </p>
            </div>

            {/* Payment Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="text-center p-6">
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        ₹{amount}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Due Amount</div>
                </Card>
                <Card className="text-center p-6">
                    <div className="text-2xl lg:text-3xl font-bold text-green-600 mb-2">
                        ₹{totalPaid}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Paid</div>
                </Card>
                <Card className="text-center p-6">
                    <div className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {data?.length || 0}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Transactions</div>
                </Card>
            </div>

            {/* Payment Action Card */}
            <Card gradient className="p-6 lg:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                    <div className="flex-1">
                        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                            Pay Maintenance Dues
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                            Amount due for Flat 702, Tower B
                        </p>
                        <div className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
                            ₹{amount}
                        </div>
                        <div className="text-sm text-green-600 mt-2">
                            Due date: 5th of next month
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3 flex-shrink-0">
                        <button
                            onClick={pay}
                            className="bg-green-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                        >
                            <span>💳</span>
                            <span>Pay via UPI</span>
                        </button>
                        <button className="border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 flex items-center justify-center space-x-2">
                            <span>🏦</span>
                            <span>Bank Transfer</span>
                        </button>
                    </div>
                </div>
            </Card>

            {/* Payment History */}
            <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                    Payment History
                </h3>

                <div className="space-y-4">
                    {data?.map((payment: any, index: number) => (
                        <div
                            key={payment.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 hover:border-green-200 dark:hover:border-green-800 transition-all duration-300 animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="flex-1">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                                        <span className="text-green-600 dark:text-green-400 text-lg">💳</span>
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900 dark:text-white">
                                            ₹{payment.amount}
                                        </div>
                                        <div className="text-sm text-gray-600 dark:text-gray-400">
                                            {payment.note || "Maintenance Payment"}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="text-right mt-2 sm:mt-0">
                                <div className="text-sm text-green-600 font-medium">
                                    Completed
                                </div>
                                <div className="text-xs text-gray-500">
                                    {new Date(payment.date).toLocaleDateString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {!data?.length && (
                    <div className="text-center py-8">
                        <div className="text-4xl mb-4">💳</div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                            No Payment History
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400">
                            Your payment records will appear here
                        </p>
                    </div>
                )}
            </Card>
        </div>
    );
}
