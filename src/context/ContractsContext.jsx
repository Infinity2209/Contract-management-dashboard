import React, { createContext, useState, useEffect } from 'react';
import contractsData from '../data/contracts.json';

export const ContractsContext = createContext();

export const ContractsProvider = ({ children }) => {
    const [contracts, setContracts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Simulate API fetch
        const fetchContracts = async () => {
            try {
                setLoading(true);
                // In a real app, fetch from API
                setTimeout(() => {
                    setContracts(contractsData);
                    setLoading(false);
                }, 1000);
            } catch ( err ) {
                setError('Failed to load contracts');
                setLoading(false);
            }
        };
        fetchContracts();
    }, []);

    const getContractById = (id) => {
        // Mock detail data
        const contract = contracts.find(c => c.id === id);
        if (contract) {
            return {
                ...contract,
                start: '2023-01-01', // Mock
                clauses: [
                    { title: 'Termination', summary: '90 days notice period.', confidence: 0.82 },
                    { title: 'Liability Cap', summary: '12 months’ fees limit.', confidence: 0.87 }
                ],
                insights: [
                    { risk: 'High', message: 'Liability cap excludes data breach costs.' },
                    { risk: 'Medium', message: 'Renewal auto-renews unless cancelled 60 days before expiry.' }
                ],
                evidence: [
                    { source: 'Section 12.2', snippet: 'Total liability limited to 12 months’ fees.', relevance: 0.91 }
                ]
            };
        }
        return null;
    };

    return (
        <ContractsContext.Provider value={{ contracts, loading, error, getContractById }}>
            {children}
        </ContractsContext.Provider>
    );
};
