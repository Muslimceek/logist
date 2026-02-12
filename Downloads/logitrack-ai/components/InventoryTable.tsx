import React, { useState } from 'react';
import { InventoryItem } from '../inventory-data';

interface InventoryTableProps {
    items: InventoryItem[];
}

export const InventoryTable: React.FC<InventoryTableProps> = ({ items }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string>('all');

    const filteredItems = items.filter(item => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.company.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    const categories = ['all', ...Array.from(new Set(items.map(i => i.category)))];

    const getTotalQuantity = (item: InventoryItem) => {
        return (
            item.locations.uluchatOstatka +
            item.locations.irkeshtam +
            item.locations.xinjiang200km +
            item.locations.xinjiang700km +
            item.locations.xinjiang1700km +
            item.locations.qingdao +
            item.locations.yuklanadi
        );
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Хом-ашё Инвентарь</h2>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder="Қидириш..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 flex-1 sm:w-64"
                        />
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>
                                    {cat === 'all' ? 'Барчаси' : cat}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">#</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Коди</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Номи</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Категория</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Компания</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Нархи</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Улучат</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Иркештам</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">XJ 200км</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">XJ 700км</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">XJ 1700км</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Циндао</th>
                            <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider font-semibold">Жами</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {filteredItems.map((item) => {
                            const total = getTotalQuantity(item);
                            return (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 text-sm text-gray-600">{item.id}</td>
                                    <td className="px-4 py-3 text-sm font-mono text-gray-900">{item.code}</td>
                                    <td className="px-4 py-3 text-sm text-gray-900 max-w-xs">
                                        <div className="truncate" title={item.name}>{item.name}</div>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            {item.category}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{item.company}</td>
                                    <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">
                                        ${item.price.toFixed(2)}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                                        {item.locations.uluchatOstatka > 0 && (
                                            <span className="font-medium text-green-600">
                                                {item.locations.uluchatOstatka.toLocaleString()}
                                            </span>
                                        )}
                                        {item.locations.uluchatOstatka === 0 && <span className="text-gray-400">0</span>}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                                        {item.locations.irkeshtam > 0 && (
                                            <span className="font-medium text-blue-600">
                                                {item.locations.irkeshtam.toLocaleString()}
                                            </span>
                                        )}
                                        {item.locations.irkeshtam === 0 && <span className="text-gray-400">0</span>}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                                        {item.locations.xinjiang200km > 0 && (
                                            <span className="font-medium text-orange-600">
                                                {item.locations.xinjiang200km.toLocaleString()}
                                            </span>
                                        )}
                                        {item.locations.xinjiang200km === 0 && <span className="text-gray-400">0</span>}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                                        {item.locations.xinjiang700km > 0 && (
                                            <span className="font-medium text-orange-600">
                                                {item.locations.xinjiang700km.toLocaleString()}
                                            </span>
                                        )}
                                        {item.locations.xinjiang700km === 0 && <span className="text-gray-400">0</span>}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                                        {item.locations.xinjiang1700km > 0 && (
                                            <span className="font-medium text-orange-600">
                                                {item.locations.xinjiang1700km.toLocaleString()}
                                            </span>
                                        )}
                                        {item.locations.xinjiang1700km === 0 && <span className="text-gray-400">0</span>}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                                        {item.locations.qingdao > 0 && (
                                            <span className="font-medium text-purple-600">
                                                {item.locations.qingdao.toLocaleString()}
                                            </span>
                                        )}
                                        {item.locations.qingdao === 0 && <span className="text-gray-400">0</span>}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-right">
                                        <span className="font-bold text-gray-900">
                                            {total.toLocaleString()} {item.unit}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {filteredItems.length === 0 && (
                <div className="p-8 text-center text-gray-500">
                    Маълумот топилмади
                </div>
            )}

            <div className="p-4 bg-gray-50 border-t border-gray-200 text-sm text-gray-600">
                Жами: {filteredItems.length} дона маҳсулот
            </div>
        </div>
    );
};
