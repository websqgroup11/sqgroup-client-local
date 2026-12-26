"use client";
import { Check } from 'lucide-react';
import { useState } from 'react';

export function UseFormContent() {
    const [selected, setSelected] = useState('Worder Visa');

    const options = ['SQ Electricals LTD', 'SQ Agricultural LTD', 'SQ Light LTD', 'TSCO Power LTD', 'SQ Power LTD', 'SQ Energy LTD'];
    return (
        <div className="w-full flex-shrink-0 rounded-2xl bg-[#1a1a1a] p-8 lg:w-[380px]">

            <div className="mb-12 space-y-3">
                {options.map((option) => {
                    const isSelected = selected === option;

                    return (
                        <div
                            key={option}
                            onClick={() => setSelected(option)}
                            className={`flex cursor-pointer items-center justify-between rounded-full p-4 ${
                                isSelected
                                    ? 'bg-gradient-to-r from-red-600 to-red-500'
                                    : 'bg-[#252525] hover:bg-gradient-to-r hover:from-red-600 hover:to-red-500'
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                {isSelected ? (
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                                        <div className="h-4 w-4 rounded-full bg-red-600" />
                                    </div>
                                ) : (
                                    <div className="h-8 w-8 rounded-full border-2 border-gray-500" />
                                )}
                                <span className="text-white">{option}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div>
                <div className="space-y-3">
                    <div className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-white" />
                        <span className="text-sm text-gray-400">Facilitating seamless access to business financing for clients</span>
                    </div>
                    <div className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-white" />
                        <span className="text-sm text-gray-400">Connecting clients with diverse funding opportunities</span>
                    </div>
                    <div className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-white" />
                        <span className="text-sm text-gray-400">Expanding business growth through unlimited financial support</span>
                    </div>
                </div>
            </div>
        </div>
    );
}