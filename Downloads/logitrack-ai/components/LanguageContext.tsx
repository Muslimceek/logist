import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'uz' | 'ru' | 'en';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations = {
    uz: {
        // General
        'app.title': 'LogiTrack AI',
        'tabs.shipments': 'Юклар',
        'tabs.inventory': 'Хом-ашё Инвентарь',
        'btn.add_shipment': 'Янги юк қўшиш',
        'btn.scan_image': 'Расмдан',
        'status.planned': 'Режалаштирилган',
        'status.in_transit': 'Йўлда',
        'status.arrived': 'Етиб келган',
        'status.inspected': 'Текширувда',
        'status.customs': 'Божхонада',
        'status.delivered': 'Етказиб берилди',

        // Headers
        'header.products_stock': 'Омбордаги маҳсулотлар',
        'header.transit_items': 'Йўлдаги юклар',
        'header.stock_items': 'Омбордаги юклар',

        // Table Columns
        'col.product_name': 'Маҳсулот номи',
        'col.eta_date': 'Келиш вақти / Сана',
        'col.qty': 'Миқдор',
        'col.net_weight': 'Нетто вазн',
        'col.gross_weight': 'Брутто вазн',
        'col.location': 'Жойлашув',
        'col.status': 'Статус',
        'col.actions': 'Амаллар',

        // Actions
        'action.edit': 'Ўзгартириш',
        'action.delete': 'Ўчириш',
        'action.save': 'Сақлаш',
        'action.cancel': 'Бекор қилиш',

        // Add/Edit Form
        'form.title.add': 'Янги юк қўшиш',
        'form.title.edit': 'Юк маълумотларини ўзгартириш',
        'label.product': 'Маҳсулот',
        'label.select_product': 'Маҳсулотни танланг',
        'label.eta': 'Кутилаётган сана (ETA)',
        'label.quantity': 'Миқдор',
        'label.net_weight': 'Нетто вазн (кг)',
        'label.gross_weight': 'Брутто вазн (кг)',
        'label.location': 'Жойлашув',
        'label.status': 'Статус',
        'label.total_price': 'Умумий нарх ($)',
        'btn.cancel': 'Бекор қилиш',
        'btn.add': 'Қўшиш',
        'btn.save': 'Сақлаш',

        // Image Importer
        'img.title': 'Расмдан юк қўшиш',
        'img.drop_text': 'Расм юклаш учун босинг',
        'img.formats': 'PNG, JPG, JPEG (максимум 10MB)',
        'img.analyzing': 'Таҳлил қилинмоқда...',
        'img.analyze_add': 'Таҳлил қилиш ва қўшиш',
        'img.change': 'Бошқа расм танлаш',
        'img.error.no_data': 'Расмдан маълумот топилмади',
        'img.valid_types': 'Қандай расмларни юклаш мумкин:',
        'img.type.invoice': 'Накладналар ва ҳисоб-фактуралар',
        'img.type.packing': 'Юк ҳужжатлари',
        'img.type.label': 'Маҳсулот тегларининг расмлари',
        'img.type.excel': 'Excel жадваллари скриншотлари',
    },
    ru: {
        // General
        'app.title': 'LogiTrack AI',
        'tabs.shipments': 'Грузы',
        'tabs.inventory': 'Инвентарь Сырья',
        'btn.add_shipment': 'Добавить груз',
        'btn.scan_image': 'Из фото',
        'status.planned': 'Запланировано',
        'status.in_transit': 'В пути',
        'status.arrived': 'Прибыл',
        'status.inspected': 'На проверке',
        'status.customs': 'На таможне',
        'status.delivered': 'Доставлен',

        // Headers
        'header.products_stock': 'Товары на складе',
        'header.transit_items': 'Грузы в пути',
        'header.stock_items': 'Грузы на складе',

        // Table Columns
        'col.product_name': 'Название товара',
        'col.eta_date': 'Дата прибытия / Дата',
        'col.qty': 'Количество',
        'col.net_weight': 'Вес нетто',
        'col.gross_weight': 'Вес брутто',
        'col.location': 'Местоположение',
        'col.status': 'Статус',
        'col.actions': 'Действия',

        // Actions
        'action.edit': 'Изменить',
        'action.delete': 'Удалить',
        'action.save': 'Сохранить',
        'action.cancel': 'Отмена',

        // Add/Edit Form
        'form.title.add': 'Добавить новый груз',
        'form.title.edit': 'Изменить данные груза',
        'label.product': 'Продукт',
        'label.select_product': 'Выберите продукт',
        'label.eta': 'Ожидаемая дата (ETA)',
        'label.quantity': 'Количество',
        'label.net_weight': 'Вес нетто (кг)',
        'label.gross_weight': 'Вес брутто (кг)',
        'label.location': 'Местоположение',
        'label.status': 'Статус',
        'label.total_price': 'Общая цена ($)',
        'btn.cancel': 'Отмена',
        'btn.add': 'Добавить',
        'btn.save': 'Сохранить',

        // Image Importer
        'img.title': 'Загрузить из фото',
        'img.drop_text': 'Нажмите, чтобы загрузить фото',
        'img.formats': 'PNG, JPG, JPEG (максимум 10MB)',
        'img.analyzing': 'Анализ...',
        'img.analyze_add': 'Анализировать и добавить',
        'img.change': 'Выбрать другое фото',
        'img.error.no_data': 'Данные не найдены',
        'img.valid_types': 'Какие фото можно загружать:',
        'img.type.invoice': 'Накладные и счета-фактуры',
        'img.type.packing': 'Упаковочные листы',
        'img.type.label': 'Этикетки продуктов',
        'img.type.excel': 'Скриншоты таблиц Excel',
    },
    en: {
        // General
        'app.title': 'LogiTrack AI',
        'tabs.shipments': 'Shipments',
        'tabs.inventory': 'Raw Details Inventory',
        'btn.add_shipment': 'Add New Shipment',
        'btn.scan_image': 'From Image',
        'status.planned': 'Planned',
        'status.in_transit': 'In Transit',
        'status.arrived': 'Arrived',
        'status.inspected': 'Inspected',
        'status.customs': 'Customs',
        'status.delivered': 'Delivered',

        // Headers
        'header.products_stock': 'Products in Stock',
        'header.transit_items': 'Items in Transit',
        'header.stock_items': 'Stock Items',

        // Table Columns
        'col.product_name': 'Product Name',
        'col.eta_date': 'ETA / Date',
        'col.qty': 'Quantity',
        'col.net_weight': 'Net Weight',
        'col.gross_weight': 'Gross Weight',
        'col.location': 'Location',
        'col.status': 'Status',
        'col.actions': 'Actions',

        // Actions
        'action.edit': 'Edit',
        'action.delete': 'Delete',
        'action.save': 'Save',
        'action.cancel': 'Cancel',

        // Add/Edit Form
        'form.title.add': 'Add New Shipment',
        'form.title.edit': 'Edit Shipment Details',
        'label.product': 'Product',
        'label.select_product': 'Select Product',
        'label.eta': 'Estimated Date (ETA)',
        'label.quantity': 'Quantity',
        'label.net_weight': 'Net Weight (kg)',
        'label.gross_weight': 'Gross Weight (kg)',
        'label.location': 'Location',
        'label.status': 'Status',
        'label.total_price': 'Total Price ($)',
        'btn.cancel': 'Cancel',
        'btn.add': 'Add',
        'btn.save': 'Save',

        // Image Importer
        'img.title': 'Import from Image',
        'img.drop_text': 'Click to upload image',
        'img.formats': 'PNG, JPG, JPEG (max 10MB)',
        'img.analyzing': 'Analyzing...',
        'img.analyze_add': 'Analyze and Add',
        'img.change': 'Select another image',
        'img.error.no_data': 'No data found in image',
        'img.valid_types': 'Supported image types:',
        'img.type.invoice': 'Invoices and bills',
        'img.type.packing': 'Packing lists',
        'img.type.label': 'Product labels',
        'img.type.excel': 'Excel table screenshots',
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<Language>('uz');

    const t = (key: string): string => {
        return translations[language][key as keyof typeof translations['uz']] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
