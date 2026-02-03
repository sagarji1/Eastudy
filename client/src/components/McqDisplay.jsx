import React, { useState } from 'react';

const McqItem = ({ questionData, index }) => {
    const [selectedOption, setSelectedOption] = useState(null);
    const [showResult, setShowResult] = useState(false);

    const handleOptionClick = (option) => {
        if (showResult) return;
        setSelectedOption(option);
        setShowResult(true);
    };

    const isCorrect = selectedOption && selectedOption === questionData.answer;

    return (
        <div className="mb-6 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 transition-all hover:shadow-md">
            <div className="flex items-start gap-4 mb-6">
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                    {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-slate-800 leading-relaxed pt-0.5">
                    {questionData.question}
                </h3>
            </div>

            <div className="grid gap-3 pl-0 sm:pl-12">
                {questionData.options.map((option, idx) => {
                    // Styles logic
                    let containerStyle = "relative w-full text-left p-4 rounded-lg border-2 transition-all duration-200 outline-none flex items-center ";
                    let icon = null;

                    if (showResult) {
                        // Check strictly if option string contains the answer key (e.g. "B") or matches exactly 
                        // To be safe assuming simple matching or start matching:
                        const isAnswer = option === questionData.answer || option.startsWith(`${questionData.answer}.`) || option.startsWith(questionData.answer);
                        const isSelected = selectedOption === option;

                        if (isAnswer) {
                            containerStyle += "bg-green-50 border-green-500 text-green-800 shadow-sm";
                            icon = (
                                <svg className="w-5 h-5 text-green-600 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                                </svg>
                            );
                        } else if (isSelected && !isAnswer) {
                            containerStyle += "bg-red-50 border-red-400 text-red-700";
                            icon = (
                                <svg className="w-5 h-5 text-red-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            );
                        } else {
                            containerStyle += "bg-white border-slate-100 text-slate-400 opacity-50";
                        }
                    } else {
                        containerStyle += "bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-slate-700 cursor-pointer";
                    }

                    return (
                        <button
                            key={idx}
                            onClick={() => handleOptionClick(option)}
                            disabled={showResult}
                            className={containerStyle}
                        >
                            <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span>
                            {option}
                            {icon}
                        </button>
                    );
                })}
            </div>

            {showResult && (
                <div className={`mt-6 pl-0 sm:pl-12 animate-fade-in-up`}>
                    <div className={`p-4 rounded-lg text-sm font-medium flex items-center gap-3 ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {isCorrect ? (
                            <>
                                <span className="text-xl">🎉</span>
                                <span>Excellent! That's the correct answer.</span>
                            </>
                        ) : (
                            <>
                                <span className="text-xl">💡</span>
                                <span>Not quite. The correct answer is <strong>{questionData.answer}</strong>.</span>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const McqDisplay = ({ mcqs }) => {
    return (
        <div className="w-full animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Generated Questions</h2>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                    {mcqs.length} Questions
                </span>
            </div>

            <div className="space-y-4">
                {mcqs.map((q, index) => (
                    <McqItem key={index} questionData={q} index={index} />
                ))}
            </div>

            <div className="mt-12 text-center">
                <button
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center text-slate-500 hover:text-blue-600 font-medium transition-colors"
                >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                    </svg>
                    Generate New Set
                </button>
            </div>
        </div>
    );
};

export default McqDisplay;
