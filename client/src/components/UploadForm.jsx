import React, { useState, useRef } from 'react';
import { generateMCQs } from '../api';

const UploadForm = ({ setMcqs, setLoading, setError }) => {
    const [file, setFile] = useState(null);
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState('Medium');
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        if (e.target.files?.[0]) setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return setError('Please upload a PDF');

        setError(null);
        setLoading(true);
        setMcqs([]);

        const formData = new FormData();
        formData.append('pdf', file);
        formData.append('topic', topic);
        formData.append('difficulty', difficulty);

        try {
            const { data } = await generateMCQs(formData);
            setMcqs(data);
        } catch (err) {
            setError('Failed to generate MCQs');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">

            {/* Upload Box */}
            <div>
                <label className="text-sm font-semibold text-slate-700">
                    Upload PDF
                </label>

                <div
                    onClick={() => fileInputRef.current.click()}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
                    }}
                    className={`
                        mt-2 h-32 rounded-xl border border-dashed
                        flex items-center justify-center cursor-pointer
                        transition-all
                        ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}
                        ${file ? 'border-green-500 bg-green-50' : ''}
                    `}
                >
                    {!file ? (
                        <div className="flex flex-col items-center gap-1 text-center">
                            <svg className="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M12 12V4m0 8l-3-3m3 3l3-3" />
                            </svg>
                            <p className="text-sm text-slate-600">
                                <span className="text-blue-600 font-medium">Click to upload</span> or drag PDF
                            </p>
                            <p className="text-xs text-slate-400">Max 30 pages</p>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <div className="bg-green-100 p-2 rounded-full">
                                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                        d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-700 truncate max-w-[200px]">
                                    {file.name}
                                </p>
                                <p className="text-xs text-green-600">Ready</p>
                            </div>
                        </div>
                    )}

                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".pdf"
                        onChange={handleFileChange}
                    />
                </div>
            </div>

            {/* Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    type="text"
                    placeholder="Focus topic (optional)"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="px-4 py-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                />

                <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="px-4 py-3 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
            </div>

            {/* CTA */}
            <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-white
                bg-blue-600 hover:bg-blue-700 transition"
            >
                Generate MCQs
            </button>
        </form>
    );
};

export default UploadForm;
