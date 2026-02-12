import React from 'react';
import { Shipment, ShipmentStatus } from '../types';
import { MapPin, Calendar, Truck, CheckCircle, Edit2, Trash2 } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface ShipmentTableProps {
  title: string;
  shipments: Shipment[];
  onStatusChange: (id: string, newStatus: ShipmentStatus) => void;
  onDelete: (id: string) => void;
  onEdit: (shipment: Shipment) => void;
  onUpdate: (id: string, data: Partial<Shipment>) => void; // Added missing prop
}

export const ShipmentTable: React.FC<ShipmentTableProps> = ({
  title,
  shipments,
  onStatusChange,
  onDelete,
  onEdit,
  onUpdate
}) => {
  const { t } = useLanguage();

  const getStatusColor = (status: ShipmentStatus) => {
    switch (status) {
      case ShipmentStatus.ARRIVED: return 'bg-green-100 text-green-800';
      case ShipmentStatus.IN_TRANSIT: return 'bg-blue-100 text-blue-800';
      case ShipmentStatus.CUSTOMS: return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDelete = (id: string) => {
    if (confirm(t('action.delete') + '?')) {
      onDelete(id);
    }
  };

  const totalNet = shipments.reduce((sum, s) => sum + (s.netWeight || 0), 0);
  const totalGross = shipments.reduce((sum, s) => sum + (s.grossWeight || 0), 0);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          {title.includes('Stock') ? <CheckCircle className="w-5 h-5 text-green-600" /> : <Truck className="w-5 h-5 text-blue-600" />}
          {title}
        </h2>
        <div className="text-sm text-gray-500">
          Total {t('col.gross_weight')}: <span className="font-bold text-gray-800">{totalGross.toLocaleString()} kg</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-100 text-xs uppercase font-semibold text-gray-500">
            <tr>
              <th className="px-6 py-3">{t('col.product_name')}</th>
              <th className="px-6 py-3">{t('col.eta_date')}</th>
              <th className="px-6 py-3">{t('col.qty')}</th>
              <th className="px-6 py-3">{t('col.net_weight')}</th>
              <th className="px-6 py-3">{t('col.gross_weight')}</th>
              <th className="px-6 py-3">{t('col.location')}</th>
              <th className="px-6 py-3">{t('col.status')}</th>
              <th className="px-6 py-3">{t('col.actions')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {shipments.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-8 text-center text-gray-400">
                  {t('img.error.no_data')}
                </td>
              </tr>
            ) : (
              shipments.map((shipment) => (
                <tr key={shipment.id} className="hover:bg-gray-50 transition-colors">
                  {/* Product Name */}
                  <td className="px-6 py-4 font-medium text-gray-900">{shipment.name}</td>

                  {/* ETA */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      {shipment.eta}
                    </div>
                  </td>

                  {/* Quantity */}
                  <td className="px-6 py-4">{shipment.quantity}</td>

                  {/* Net Weight */}
                  <td className="px-6 py-4">{shipment.netWeight?.toLocaleString()}</td>

                  {/* Gross Weight */}
                  <td className="px-6 py-4">{shipment.grossWeight?.toLocaleString()}</td>

                  {/* Current Location */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      {shipment.currentLocation}
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <select
                      value={shipment.status}
                      onChange={(e) => onStatusChange(shipment.id, e.target.value as ShipmentStatus)}
                      className={`px-2 py-1 rounded-full text-xs font-semibold border-0 cursor-pointer outline-none ${getStatusColor(shipment.status)}`}
                    >
                      {Object.values(ShipmentStatus).map(s => (
                        <option key={s} value={s}>
                          {t(`status.${s.toLowerCase().replace(' ', '_')}`) || s}
                        </option>
                      ))}
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onEdit(shipment)}
                        className="flex items-center gap-1 px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-xs font-medium"
                      >
                        <Edit2 className="w-3 h-3" />
                        {t('action.edit')}
                      </button>
                      <button
                        onClick={() => handleDelete(shipment.id)}
                        className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-xs font-medium"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {shipments.length > 0 && (
            <tfoot className="bg-gray-50 font-semibold text-gray-900">
              <tr>
                <td className="px-6 py-3" colSpan={3}>Totals:</td>
                <td className="px-6 py-3">{totalNet.toLocaleString()}</td>
                <td className="px-6 py-3">{totalGross.toLocaleString()}</td>
                <td colSpan={3}></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};
