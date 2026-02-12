import React, { useState } from 'react';
import { X, Upload, Camera, Loader2 } from 'lucide-react';
import { ShipmentFormData } from '../types';
import { useLanguage } from './LanguageContext';

interface ImageImporterProps {
    onClose: () => void;
    onImport: (data: Partial<ShipmentFormData>[]) => void;
}

export const ImageImporter: React.FC<ImageImporterProps> = ({ onClose, onImport }) => {
    const { t } = useLanguage();
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (!file.type.startsWith('image/')) {
                setError(t('img.error.no_data')); // Using generic error for now or add specific key
                return;
            }
            setSelectedImage(file);
            setError(null);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedImage) {
            setError(t('img.drop_text')); // "Click to upload image" as reminder
            return;
        }

        setLoading(true);
        setError(null);

        try {
            console.log('📷 Starting image analysis...');

            // Convert image to base64
            const reader = new FileReader();
            reader.onloadend = async () => {
                try {
                    const base64Image = (reader.result as string).split(',')[1];
                    console.log('✅ Image converted to base64');

                    // Dynamic import to avoid issues
                    const { analyzeImageWithGemini } = await import('../utils/gemini');

                    console.log('🚀 Calling Gemini API...');
                    const shipments = await analyzeImageWithGemini(base64Image, selectedImage.type);

                    if (shipments && shipments.length > 0) {
                        console.log('✅ Found shipments:', shipments.length);
                        onImport(shipments);
                        onClose();
                    } else {
                        console.warn('⚠️ No shipments found in image');
                        setError(t('img.error.no_data'));
                    }
                } catch (err: any) {
                    console.error('❌ Error in analysis:', err);
                    setError(err.message || t('img.error.no_data'));
                } finally {
                    setLoading(false);
                }
            };

            reader.onerror = () => {
                console.error('❌ Failed to read file');
                setError(t('img.error.no_data'));
                setLoading(false);
            };

            reader.readAsDataURL(selectedImage);
        } catch (err: any) {
            console.error('❌ Error starting analysis:', err);
            setError(t('img.error.no_data'));
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Camera className="w-6 h-6 text-indigo-600" />
                        <h2 className="text-xl font-bold text-gray-900">{t('img.title')}</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Instructions */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <h3 className="font-semibold text-blue-900 mb-2">{t('img.valid_types')}</h3>
                        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                            <li>{t('img.type.invoice')}</li>
                            <li>{t('img.type.packing')}</li>
                            <li>{t('img.type.label')}</li>
                            <li>{t('img.type.excel')}</li>
                        </ul>
                    </div>

                    {/* Image Upload Area */}
                    {!imagePreview ? (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-indigo-400 transition-colors">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageSelect}
                                className="hidden"
                                id="image-upload"
                            />
                            <label
                                htmlFor="image-upload"
                                className="cursor-pointer flex flex-col items-center"
                            >
                                <Upload className="w-16 h-16 text-gray-400 mb-4" />
                                <p className="text-lg font-medium text-gray-700 mb-2">
                                    {t('img.drop_text')}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {t('img.formats')}
                                </p>
                            </label>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {/* Image Preview */}
                            <div className="relative rounded-lg overflow-hidden border border-gray-200">
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="w-full h-auto max-h-96 object-contain bg-gray-50"
                                />
                                <button
                                    onClick={() => {
                                        setSelectedImage(null);
                                        setImagePreview(null);
                                    }}
                                    className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Change Image Button */}
                            <div className="flex justify-center">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageSelect}
                                    className="hidden"
                                    id="image-change"
                                />
                                <label
                                    htmlFor="image-change"
                                    className="cursor-pointer px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                                >
                                    {t('img.change')}
                                </label>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
                            {error}
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            onClick={onClose}
                            disabled={loading}
                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium disabled:opacity-50"
                        >
                            {t('btn.cancel')}
                        </button>
                        <button
                            onClick={handleAnalyze}
                            disabled={!selectedImage || loading}
                            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    {t('img.analyzing')}
                                </>
                            ) : (
                                <>
                                    <Camera className="w-4 h-4" />
                                    {t('img.analyze_add')}
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
