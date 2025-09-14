import React, { useState, useRef } from 'react';
import { Upload, X, File, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const UploadModal = ({ isOpen, onClose }) => {
    const [files, setFiles] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selectedFiles = Array.from(e.target.files);
        processFiles(selectedFiles);
    };

    const processFiles = (selectedFiles) => {
        const newFiles = selectedFiles.map((file) => ({
            file,
            status: 'pending',
            id: Math.random().toString(36).substr(2, 9),
            size: formatFileSize(file.size),
            type: file.type || 'Unknown'
        }));
        setFiles(prev => [...prev, ...newFiles]);
    };

    const formatFileSize = (bytes) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    };

    const removeFile = (id) => {
        setFiles(prev => prev.filter(file => file.id !== id));
    };

    const handleUpload = () => {
        setUploading(true);
        
        // Simulate upload with progressive status updates
        files.forEach((file, index) => {
            setTimeout(() => {
                setFiles(prev => 
                    prev.map(f => 
                        f.id === file.id ? { ...f, status: 'uploading' } : f
                    )
                );
                
                // Simulate success after delay
                setTimeout(() => {
                    setFiles(prev => 
                        prev.map(f => 
                            f.id === file.id ? { ...f, status: 'success' } : f
                        )
                    );
                }, 1000);
            }, index * 200);
        });

        setTimeout(() => {
            setUploading(false);
        }, 2000 + files.length * 200);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        const droppedFiles = Array.from(e.dataTransfer.files);
        processFiles(droppedFiles);
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'success':
                return <CheckCircle className="w-4 h-4 text-green-500" />;
            case 'error':
                return <AlertCircle className="w-4 h-4 text-red-500" />;
            case 'uploading':
                return <Loader className="w-4 h-4 text-blue-500 animate-spin" />;
            default:
                return <File className="w-4 h-4 text-gray-400" />;
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'success': return 'Uploaded';
            case 'error': return 'Failed';
            case 'uploading': return 'Uploading...';
            default: return 'Ready';
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Upload Files</h2>
                        <p className="text-sm text-gray-500 mt-1">Upload contracts and related documents</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Upload Area */}
                <div className="p-6 flex-1 overflow-hidden flex flex-col">
                    <div
                        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
                            dragActive
                                ? 'border-blue-500 bg-blue-50'
                                : files.length > 0
                                ? 'border-gray-200 bg-gray-50'
                                : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50/50'
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            multiple
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".pdf,.doc,.docx,.txt"
                        />
                        
                        <Upload className={`w-12 h-12 mx-auto mb-4 ${dragActive ? 'text-blue-500' : 'text-gray-400'}`} />
                        
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {dragActive ? 'Drop files here' : 'Choose files to upload'}
                        </h3>
                        
                        <p className="text-gray-500 mb-4">
                            Drag and drop your files here, or click to browse
                        </p>
                        
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                        >
                            Browse Files
                        </button>
                        
                        <p className="text-xs text-gray-400 mt-3">
                            Supported formats: PDF, DOC, DOCX, TXT (Max 10MB each)
                        </p>
                    </div>

                    {/* File List */}
                    {files.length > 0 && (
                        <div className="mt-6 flex-1 overflow-hidden flex flex-col">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-semibold text-gray-900">
                                    Files to upload ({files.length})
                                </h3>
                                <button
                                    onClick={() => setFiles([])}
                                    className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
                                >
                                    Clear all
                                </button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto space-y-3 max-h-64">
                                {files.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                                    >
                                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                                            {getStatusIcon(item.status)}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center space-x-2">
                                                    <p className="text-sm font-medium text-gray-900 truncate">
                                                        {item.file.name}
                                                    </p>
                                                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                                                        item.status === 'success'
                                                            ? 'bg-green-100 text-green-700'
                                                            : item.status === 'error'
                                                            ? 'bg-red-100 text-red-700'
                                                            : item.status === 'uploading'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : 'bg-gray-100 text-gray-600'
                                                    }`}>
                                                        {getStatusText(item.status)}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    {item.size} • {item.type}
                                                </p>
                                            </div>
                                        </div>
                                        
                                        {item.status === 'pending' && (
                                            <button
                                                onClick={() => removeFile(item.id)}
                                                className="ml-3 p-1 hover:bg-gray-100 rounded transition-colors"
                                            >
                                                <X className="w-4 h-4 text-gray-400" />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center p-6 border-t border-gray-100 bg-gray-50/50">
                    <div className="text-sm text-gray-600">
                        {files.length > 0 && (
                            <span>
                                {files.filter(f => f.status === 'success').length} of {files.length} files uploaded
                            </span>
                        )}
                    </div>
                    
                    <div className="flex space-x-3">
                        <button
                            onClick={onClose}
                            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
                            disabled={uploading}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleUpload}
                            disabled={files.length === 0 || uploading || files.every(f => f.status === 'success')}
                            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                        >
                            {uploading ? (
                                <>
                                    <Loader className="w-4 h-4 animate-spin" />
                                    <span>Uploading...</span>
                                </>
                            ) : (
                                <>
                                    <Upload className="w-4 h-4" />
                                    <span>Upload Files</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadModal;