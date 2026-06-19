export const organizations: Record<string, any> = {
    msf: {
        name: 'Doctors Without Borders', short: 'MSF', type: 'Medical Verification',
        categories: ['Medical', 'Emergency', 'Mental Health'],
        icon: 'fa6-solid:staff-snake', color: '#e74c3c',
        description: 'Médecins Sans Frontières provides independent, impartial medical humanitarian assistance.',
        services: ['Medical Supply Verification', 'Field Hospital Endorsement', 'Evacuation Coordination'],
        contact: { email: 'verify@msf.org', phone: '+1-212-679-6800', website: 'https://msf.org' },
        lastUpdated: '2026-03-28', status: 'Active', reviewCount: 47,
        reviews: [], resources: []
    },
    arc: {
        name: 'American Red Cross', short: 'ARC', type: 'Shelter & Disaster Verification',
        categories: ['Housing', 'Emergency', 'Food'],
        icon: 'fa6-solid:house-medical', color: '#3498db',
        description: 'The American Red Cross verifies shelter, housing, and disaster relief requests.',
        services: ['Shelter Assessment', 'Disaster Relief Coordination'],
        contact: { email: 'partnerships@redcross.org', phone: '+1-800-733-2767', website: 'https://redcross.org' },
        lastUpdated: '2026-03-30', status: 'Active', reviewCount: 31,
        reviews: [], resources: []
    },
    cwn: {
        name: 'ClearWater NGO', short: 'CWN', type: 'Water & Environmental Verification',
        categories: ['Housing', 'Emergency'],
        icon: 'fa6-solid:glass-water', color: '#1abc9c',
        description: 'ClearWater NGO specializes in water security and environmental infrastructure.',
        services: ['Water System Verification', 'Sanitation Endorsement'],
        contact: { email: 'info@clearwaterngo.org', phone: '+1-555-CLEAN-H2O', website: 'https://clearwaterngo.org' },
        lastUpdated: '2026-03-25', status: 'Active', reviewCount: 12,
        reviews: [], resources: []
    },
    aero: {
        name: 'AeroDrop DAO', short: 'AERO', type: 'Logistics & Supply Chain Verification',
        categories: ['Transportation', 'Food', 'Medical'],
        icon: 'fa6-solid:plane-departure', color: '#8e44ad',
        description: 'Decentralized autonomous logistics network for remote/inaccessible locations.',
        services: ['Cargo Drone Contracts', 'Supply Chain Tracking'],
        contact: { email: 'ops@aerodrop.dao', phone: 'N/A (DAO)', website: 'https://aerodrop.dao' },
        lastUpdated: '2026-04-01', status: 'Active', reviewCount: 8,
        reviews: [], resources: []
    },
    txfc: {
        name: 'Texas Freight Co-op', short: 'TXFC', type: 'Ground Transport Verification',
        categories: ['Transportation', 'Housing'],
        icon: 'fa6-solid:truck', color: '#2ecc71',
        description: 'Regional freight cooperative providing overland supply delivery verification.',
        services: ['Freight Manifest Verification', 'Heavy Equipment Transport'],
        contact: { email: 'dispatch@txfc.coop', phone: '+1-800-555-TXFC', website: 'https://txfc.coop' },
        lastUpdated: '2026-03-27', status: 'Active', reviewCount: 19,
        reviews: [], resources: []
    },
    grn: {
        name: 'Global RescueNet', short: 'GRN', type: 'Emergency Evacuation Verification',
        categories: ['Emergency', 'Transportation', 'Medical'],
        icon: 'fa6-solid:truck-medical', color: '#e67e22',
        description: 'International emergency response network verifying evacuation and rescue requests.',
        services: ['Evacuation Authorization', 'Emergency Transport Verification'],
        contact: { email: 'command@rescuenet.global', phone: '+44-20-7946-0958', website: 'https://rescuenet.global' },
        lastUpdated: '2026-04-02', status: 'Active', reviewCount: 24,
        reviews: [], resources: []
    },
    pbl: {
        name: 'Pro Bono Legal Network', short: 'PBLN', type: 'Legal Verification & Aid',
        categories: ['Legal'],
        icon: 'fa6-solid:scale-balanced', color: '#9b59b6',
        description: 'Verifies requests for legal defense funds and representation costs.',
        services: ['Legal Documentation Verification', 'Case Viability Assessment'],
        contact: { email: 'intake@pbln.org', phone: '+1-800-LAW-HOPE', website: 'https://pbln.org' },
        lastUpdated: '2026-04-03', status: 'Active', reviewCount: 15,
        reviews: [], resources: []
    },
    edu: {
        name: 'EduAccess Initiative', short: 'EAI', type: 'Educational Grant Verification',
        categories: ['Education'],
        icon: 'fa6-solid:graduation-cap', color: '#2ecc71',
        description: 'Validates requests for tuition relief, educational supplies, and school rebuilds.',
        services: ['School Enrollment Verification', 'Supply Cost Analysis'],
        contact: { email: 'grants@eduaccess.org', phone: '+1-555-EDU-HOPE', website: 'https://eduaccess.org' },
        lastUpdated: '2026-04-01', status: 'Active', reviewCount: 28,
        reviews: [], resources: []
    }
};
