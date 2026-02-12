import React, { useState, useMemo } from 'react';
import { X, Plus } from 'lucide-react';
import { ShipmentStatus, ShipmentFormData } from '../types';
import { INVENTORY_DATA } from '../inventory-data';
import { useLanguage } from './LanguageContext';

interface AddShipmentFormProps {
    onClose: () => void;
    onAdd: (shipment: Partial<ShipmentFormData>) => void;
}

export const AddShipmentForm: React.FC<AddShipmentFormProps> = ({ onClose, onAdd }) => {
    const { t } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState<Partial<ShipmentFormData>>({
        name: '',
        eta: new Date().toISOString().split('T')[0],
        quantity: 1,
        netWeight: 0,
        grossWeight: 0,
        currentLocation: 'Qingdao Port',
        containerNumber: '',
        status: ShipmentStatus.PLANNED,
    });

    const filteredProducts = useMemo(() => {
        if (!searchTerm) return [];
        return INVENTORY_DATA
            .filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.code.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .slice(0, 10);
    }, [searchTerm]);

    const handleProductSelect = (productName: string, productCode: string) => {
        setFormData(prev => ({ ...prev, name: `${productName} (${productCode})` }));
        setSearchTerm('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name) {
            alert(t('label.select_product')); // Simplified alert
            return;
        }
        onAdd(formData);
        onClose();
    };

    const handleChange = (field: keyof ShipmentFormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">{t('form.title.add')}</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Product Name with Autocomplete */}
                    <div className="relative">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t('label.product')} *
                        </label>
                        <input
                            type="text"
                            value={formData.name || ''}
                            onChange={(e) => {
                                handleChange('name', e.target.value);
                                setSearchTerm(e.target.value);
                            }}
                            placeholder={t('label.select_product')}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />

                        {/* Autocomplete Dropdown */}
                        {searchTerm && filteredProducts.length > 0 && (
                            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                {filteredProducts.map((product) => (
                                    <button
                                        key={product.id}
                                        type="button"
                                        onClick={() => handleProductSelect(product.name, product.code)}
                                        className="w-full px-4 py-3 text-left hover:bg-indigo-50 transition-colors border-b border-gray-100 last:border-b-0"
                                    >
                                        <div className="font-medium text-gray-900">{product.name}</div>
                                        <div className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                                            <span className="font-mono">{product.code}</span>
                                            <span>•</span>
                                            <span>{product.company}</span>
                                            <span>•</span>
                                            <span className="text-indigo-600">${product.price}/{product.unit}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* ETA */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('col.eta_date')}
                            </label>
                            <input
                                type="date"
                                value={formData.eta || ''}
                                onChange={(e) => handleChange('eta', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* Quantity */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('col.qty')}
                            </label>
                            <input
                                type="number"
                                value={formData.quantity || 1}
                                onChange={(e) => handleChange('quantity', parseInt(e.target.value))}
                                min="1"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* Net Weight */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('col.net_weight')} (kg)
                            </label>
                            <input
                                type="number"
                                value={formData.netWeight || 0}
                                onChange={(e) => handleChange('netWeight', parseFloat(e.target.value))}
                                min="0"
                                step="0.01"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* Gross Weight */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('col.gross_weight')} (kg)
                            </label>
                            <input
                                type="number"
                                value={formData.grossWeight || 0}
                                onChange={(e) => handleChange('grossWeight', parseFloat(e.target.value))}
                                min="0"
                                step="0.01"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />
                        </div>

                        {/* Current Location */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('col.location')}
                            </label>
                            <select
                                value={formData.currentLocation || 'Qingdao Port'}
                                onChange={(e) => handleChange('currentLocation', e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                <option value="Qingdao Port">Qingdao Port</option>
                                <option value="XinJiang - 1700 Km">XinJiang - 1700 Km</option>
                                <option value="XinJiang - 700 Km">XinJiang - 700 Km</option>
                                <option value="XinJiang - 200 Km">XinJiang - 200 Km</option>
                                <option value="XinJiang - 100 Km">XinJiang - 100 Km</option>
                                <option value="Irkeshtam Border">Irkeshtam Border</option>
                                <option value="Uluchat Warehouse">Uluchat Warehouse</option>
                            </select>
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                {t('col.status')}
                            </label>
                            <select
                                value={formData.status || ShipmentStatus.PLANNED}
                                onChange={(e) => handleChange('status', e.target.value as ShipmentStatus)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                {Object.values(ShipmentStatus).map(s => (
                                    <option key={s} value={s}>
                                        {t(`status.${s.toLowerCase().replace(' ', '_')}`) || s}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Container Number */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Container Number (Optional)
                        </label>
                        <input
                            type="text"
                            value={formData.containerNumber || ''}
                            onChange={(e) => handleChange('containerNumber', e.target.value)}
                            placeholder="e.g., CONT-2024-001"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                        >
                            {t('btn.cancel')}
                        </button>
                        <button
                            type="submit"
                            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                        >
                            <Plus className="w-4 h-4" />
                            {t('btn.add')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};
