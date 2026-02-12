export interface InventoryItem {
    id: number;
    code: string;
    name: string;
    category: string; // Хом-ашё, Эх-Кисм, Жихоз
    unit: string; // кг, дона
    price: number;
    company: string;
    locations: {
        uluchatOstatka: number;
        irkeshtam: number;
        xinjiang200km: number;
        xinjiang700km: number;
        xinjiang1700km: number;
        qingdao: number;
        yuklanadi: number;
    };
}

export const INVENTORY_DATA: InventoryItem[] = [
    {
        id: 2,
        code: 'KR-AL-16-5980',
        name: 'ONEMIDE D-260',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 5.05,
        company: 'Alpen',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 4560,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 3,
        code: 'KR-AL-REM-2524',
        name: 'EPIKOTE 828, KER 880',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 3.30,
        company: 'Alpen',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 4,
        code: 'CN-SKG-71',
        name: 'Coating thinner',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.10,
        company: 'Batong',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 5,
        code: 'CN-SSX-329',
        name: 'PMA',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.34,
        company: 'Henan GP',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 6,
        code: 'CN-SSM-96',
        name: 'BUTYL GLYCOL ACETAT (BCSA/BGA)',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.73,
        company: 'Henan GP',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 7,
        code: 'CN-SR-72-5737',
        name: 'AROMATIC SOLVENT -150',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.15,
        company: 'Henan GP',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 8,
        code: 'CN-SEB-45',
        name: 'BUTYL GLYCOL(BG) 2-BUTOXYETHANOL',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.54,
        company: 'Henan GP',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 9,
        code: 'CN-RV-48-3412',
        name: 'ЛБ 110 (LG)',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 2.01,
        company: 'Kimteks',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 10,
        code: 'CN-FQQ-2131',
        name: 'DINP',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.28,
        company: 'MBT',
        locations: {
            uluchatOstatka: 23750,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 30400,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 11,
        code: 'CN-PZ-57-2074',
        name: 'KC1303D-SW EXTERIOR STERLING SILVER',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 16.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 50,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 12,
        code: 'CN-ES-56-4965',
        name: 'Reolosil QS-20',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 5.52,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 1080,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 13,
        code: 'CN-EW-66-5720',
        name: 'Sf china',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 0.37,
        company: 'MBT',
        locations: {
            uluchatOstatka: 15000,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 14,
        code: 'CN-HV-71-5614',
        name: 'PVC PB 108',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.18,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 15,
        code: 'CN-HV-79-3505',
        name: 'PVC PA-70',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.52,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 16,
        code: 'CN-PB-78-2414',
        name: 'Carbon black',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 3.50,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 17,
        code: 'CN-PZ-52-5625',
        name: 'IRIODIN 9219 SW RUTILE LILAC PEARL',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 22.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 18,
        code: 'CN-PZ-22-7107',
        name: 'XIRALLIC T60-20 SW SUNBEAM GOLD KR-PZ-22-7107',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 100.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 19,
        code: 'CN-PZ-22-5023',
        name: 'IRIODIN #9504 RED SW',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 22.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 20,
        code: 'CN-PZ-32-8022',
        name: 'KC6303D-SW',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 22.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 21,
        code: 'CN-PZ-69-3025',
        name: 'XIRALLIC T60-25 SW COSMIC TURQUOISE',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 100.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 22,
        code: 'CN-PZ-95-4257',
        name: 'LUMINA EXTERIOR TURQUOISE T303D',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 23.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 23,
        code: 'CN-PZ-49-6297',
        name: 'IRIODIN 9121 SW RUTILE LUSTRE SATIN',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 16.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 24,
        code: 'CN-PZ-31-8705',
        name: 'KC9225SW',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 22.50,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 25,
        code: 'CN-KT-91-5568',
        name: 'DISODIUM PHOSPHATE ANHYDROUS',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 3.43,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 26,
        code: 'CN-AW-63-1256',
        name: 'SUNFOL AF-500',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 4.32,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 27,
        code: 'CN-AW-46-7069',
        name: 'SUNFOL X-100',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 5.12,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 28,
        code: 'CN-8010 PS',
        name: 'Паста',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 3.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 29,
        code: 'CN-8000 LB',
        name: 'Биндер',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.98,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 30,
        code: 'CN-1701 EG',
        name: 'Паста қора',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 2.30,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 31,
        code: 'CN-1701 ELB',
        name: 'Биндер қора',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 2.21,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 32,
        code: 'KR-ORC-4237',
        name: 'Acryl Resin',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 3.22,
        company: 'ORC',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 5040,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 33,
        code: 'KR-ORC-8584',
        name: 'Acrylic modifed cpo resin',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 4.40,
        company: 'ORC',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 7200,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 34,
        code: 'KR-ORC-6255',
        name: 'Acryl Resin',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 2.63,
        company: 'ORC',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 3600,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 35,
        code: 'KR-ORC-4731',
        name: 'Cardura E-10 Modified Acryl Polyol',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 2.70,
        company: 'ORC',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 36,
        code: 'KR-RC-12-6255/UZ/180K',
        name: 'Acryl Resin',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 2.50,
        company: 'PPG',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 20160,
            yuklanadi: 0
        }
    },
    {
        id: 37,
        code: 'KR-PA-23-2573',
        name: 'Al-Paste 4100',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 111.39,
        company: 'PPG',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 20,
            yuklanadi: 0
        }
    },
    {
        id: 38,
        code: 'KR-IMT-700S/UZ/17K',
        name: 'Imt#45 Black Carbon Metalic(G15)',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 25.28,
        company: 'PPG',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 170,
            yuklanadi: 0
        }
    },
    {
        id: 39,
        code: 'KR-KTZ-201L/UZ/2.61K',
        name: 'K9021 FLASH CLEAR',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 4.90,
        company: 'PPG',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 40,
        code: 'KR-RUH-950M/UZ/1.38K',
        name: 'HIGHSOLID MEDIUM HARDENER',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 6.37,
        company: 'PPG',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 41,
        code: 'KR-E6500HSCI',
        name: 'Epic 200R Binder',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.98,
        company: 'PPG',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 42,
        code: 'KR-E6489CI',
        name: 'Epic 200R Paste',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 4.01,
        company: 'PPG',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 43,
        code: 'CN-KT-32-5815',
        name: 'SODIUM META SILICATE',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 0.34,
        company: 'Sh Zhishang',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 44,
        code: 'RU-KT-31-4394',
        name: 'SODIUM NITRATE',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 0.79,
        company: 'Uralchem RU',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 45,
        code: 'CN-RR-29-1344',
        name: 'Wannate HTP 100',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 4.00,
        company: 'WANHUA',
        locations: {
            uluchatOstatka: 7040,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 46,
        code: 'CN-SSE-86',
        name: 'Butyl acetate',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 0.86,
        company: 'Ying Tat',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 15840,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 47,
        code: 'CN-SR-61-8557',
        name: 'MIXED XYLENE',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 0.89,
        company: 'Ying Tat',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 23040,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 48,
        code: 'CN-SSE-255',
        name: 'Ethyl acetate',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 0.80,
        company: 'Ying Tat',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 7200,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 49,
        code: 'CN-SRA-93',
        name: 'Aromatic Solvent-100 Type',
        category: 'Хом-ашё',
        unit: 'кг',
        price: 1.05,
        company: 'Ying Tat',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 50,
        code: '-',
        name: 'Кара акмулиатор',
        category: 'Эх-Кисм',
        unit: 'дона',
        price: 0.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 1,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 51,
        code: '-',
        name: 'Grip (200 microns)',
        category: 'Эх-Кисм',
        unit: 'дона',
        price: 611.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 52,
        code: ' ',
        name: 'Metal cup',
        category: 'Эх-Кисм',
        unit: 'дона',
        price: 0.26,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 53,
        code: '-',
        name: 'Grip (350 microns)',
        category: 'Эх-Кисм',
        unit: 'дона',
        price: 611.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 0,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    },
    {
        id: 54,
        code: '-',
        name: 'Пластик паддон',
        category: 'Жихоз',
        unit: 'дона',
        price: 21.00,
        company: 'MBT',
        locations: {
            uluchatOstatka: 207,
            irkeshtam: 0,
            xinjiang200km: 0,
            xinjiang700km: 0,
            xinjiang1700km: 0,
            qingdao: 0,
            yuklanadi: 0
        }
    }
];
