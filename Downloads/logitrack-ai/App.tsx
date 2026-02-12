import React, { useState, useEffect } from 'react';
import { Truck, Package, Activity, FileText, Box, Plus } from 'lucide-react';
import { Shipment, ShipmentStatus, ShipmentFormData } from './types';
import { INITIAL_SHIPMENTS } from './constants';
import { INVENTORY_DATA } from './inventory-data';
import { ShipmentTable } from './components/ShipmentTable';
import { StatsCard } from './components/StatsCard';
import { AIImporter } from './components/AIImporter';
import { InventoryTable } from './components/InventoryTable';
import { AddShipmentForm } from './components/AddShipmentForm';
import { EditShipmentForm } from './components/EditShipmentForm';
import { ImageImporter } from './components/ImageImporter';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

// UUID generator function for compatibility
const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

type Tab = 'shipments' | 'inventory';

const DashboardContent: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>('shipments');
  const [shipments, setShipments] = useState<Shipment[]>(() => {
    const saved = localStorage.getItem('logitrack_data');
    return saved ? JSON.parse(saved) : INITIAL_SHIPMENTS;
  });

  const [showAIModal, setShowAIModal] = useState(false);
  const [showAddShipmentModal, setShowAddShipmentModal] = useState(false);
  const [showImageImporter, setShowImageImporter] = useState(false);
  const [editingShipment, setEditingShipment] = useState<Shipment | null>(null);

  useEffect(() => {
    localStorage.setItem('logitrack_data', JSON.stringify(shipments));
  }, [shipments]);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this shipment?')) {
      setShipments(prev => prev.filter(s => s.id !== id));
    }
  };

  const handleUpdate = (id: string, updates: Partial<Shipment>) => {
    setShipments(prev => prev.map(s =>
      s.id === id
        ? { ...s, ...updates, lastUpdated: new Date().toISOString() }
        : s
    ));
  };

  const handleStatusChange = (id: string, newStatus: ShipmentStatus) => {
    setShipments(prev => prev.map(s => {
      if (s.id === id) {
        let newLocation = s.currentLocation;
        // Simple logic to auto-update location text based on status change for demo
        if (newStatus === ShipmentStatus.ARRIVED) newLocation = 'Uluchat Warehouse';
        if (newStatus === ShipmentStatus.IN_TRANSIT && s.status === ShipmentStatus.ARRIVED) newLocation = 'Departed Warehouse';

        return { ...s, status: newStatus, currentLocation: newLocation, lastUpdated: new Date().toISOString() };
      }
      return s;
    }));
  };

  const handleAIImport = (data: Partial<ShipmentFormData>[]) => {
    const newShipments: Shipment[] = data.map((item) => ({
      id: generateId(),
      name: item.name || 'Unknown Item',
      eta: item.eta || new Date().toISOString().split('T')[0],
      quantity: item.quantity || 1,
      netWeight: item.netWeight || 0,
      grossWeight: item.grossWeight || 0,
      currentLocation: item.currentLocation || 'China Warehouse',
      status: (item.status as ShipmentStatus) || ShipmentStatus.PLANNED,
      containerNumber: item.containerNumber,
      lastUpdated: new Date().toISOString(),
    }));

    setShipments(prev => [...newShipments, ...prev]);
  };

  const handleAddShipment = (data: Partial<ShipmentFormData>) => {
    const newShipment: Shipment = {
      id: generateId(),
      name: data.name || 'Unknown Item',
      eta: data.eta || new Date().toISOString().split('T')[0],
      quantity: data.quantity || 1,
      netWeight: data.netWeight || 0,
      grossWeight: data.grossWeight || 0,
      currentLocation: data.currentLocation || 'Qingdao Port',
      status: (data.status as ShipmentStatus) || ShipmentStatus.PLANNED,
      containerNumber: data.containerNumber,
      lastUpdated: new Date().toISOString(),
    };

    setShipments(prev => [newShipment, ...prev]);
  };

  const stockShipments = shipments.filter(s => s.status === ShipmentStatus.ARRIVED);
  const transitShipments = shipments.filter(s => s.status !== ShipmentStatus.ARRIVED);

  const totalTransitWeight = transitShipments.reduce((sum, s) => sum + (s.grossWeight || 0), 0);
  const totalStockWeight = stockShipments.reduce((sum, s) => sum + (s.grossWeight || 0), 0);

  const chartData = [
    { name: 'In Stock', value: stockShipments.length },
    { name: 'In Transit', value: transitShipments.length },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">LogiTrack <span className="text-indigo-600">AI</span></h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setLanguage('uz')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${language === 'uz' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                UZ
              </button>
              <button
                onClick={() => setLanguage('ru')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${language === 'ru' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                RU
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${language === 'en' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
              >
                EN
              </button>
            </div>
            {/* 
            <button
              onClick={() => setShowAIModal(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all text-sm font-medium"
            >
              <FileText className="w-4 h-4" />
              AI Import
            </button>
            */}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('shipments')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'shipments'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <Truck className="w-4 h-4" />
              {t('tabs.shipments')}
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'inventory'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <Box className="w-4 h-4" />
              {t('tabs.inventory')}
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">

        {activeTab === 'shipments' && (
          <>
            {/* Header with Add Button */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">{t('tabs.shipments')}</h2>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAddShipmentModal(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  {t('btn.add_shipment')}
                </button>
                <button
                  onClick={() => setShowImageImporter(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all text-sm font-medium"
                >
                  <Package className="w-4 h-4" />
                  📷 {t('btn.scan_image')}
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatsCard
                title={t('header.transit_items')}
                value={`${totalTransitWeight.toLocaleString()} kg`}
                icon={Activity}
                colorClass="bg-blue-500"
              />
              <StatsCard
                title={t('header.stock_items')}
                value={`${totalStockWeight.toLocaleString()} kg`}
                icon={Package}
                colorClass="bg-green-500"
              />
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-center h-full">
                <div className="w-full h-24">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={30}
                        outerRadius={40}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={index === 0 ? '#10B981' : '#3B82F6'} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="text-xs text-gray-500 ml-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    {t('header.stock_items')}: {stockShipments.length}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    {t('header.transit_items')}: {transitShipments.length}
                  </div>
                </div>
              </div>
            </div>

            {/* Content Tabs/Sections */}
            <div className="space-y-8">
              <section>
                <ShipmentTable
                  title={t('header.transit_items')}
                  shipments={transitShipments}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                  onEdit={setEditingShipment}
                  onUpdate={handleUpdate}
                />
              </section>

              <section>
                <ShipmentTable
                  title={t('header.stock_items')}
                  shipments={stockShipments}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                  onEdit={setEditingShipment}
                  onUpdate={handleUpdate}
                />
              </section>
            </div>
          </>
        )}

        {activeTab === 'inventory' && (
          <div className="space-y-6">
            <InventoryTable items={INVENTORY_DATA} />
          </div>
        )}

      </main>

      {/* AI Modal */}
      {showAIModal && (
        <AIImporter
          onClose={() => setShowAIModal(false)}
          onImport={handleAIImport}
        />
      )}

      {/* Add Shipment Modal */}
      {showAddShipmentModal && (
        <AddShipmentForm
          onClose={() => setShowAddShipmentModal(false)}
          onAdd={handleAddShipment}
        />
      )}

      {/* Edit Shipment Modal */}
      {editingShipment && (
        <EditShipmentForm
          shipment={editingShipment}
          onClose={() => setEditingShipment(null)}
          onSave={handleUpdate}
        />
      )}

      {/* Image Importer Modal */}
      {showImageImporter && (
        <ImageImporter
          onClose={() => setShowImageImporter(false)}
          onImport={handleAIImport}
        />
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <DashboardContent />
    </LanguageProvider>
  );
};

export default App;
