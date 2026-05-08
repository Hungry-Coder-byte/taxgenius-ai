import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { TaxOptimizationResponse } from '../api/client';
import Layout from '../components/Layout';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';

const Homepage: React.FC = () => {
  const [taxOptimizationResponse, setTaxOptimizationResponse] = useState<TaxOptimizationResponse | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      axios.post('/api/tax-optimization', {
        financialData: user.financialData,
      })
        .then((response) => {
          setTaxOptimizationResponse(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [user]);

  return (
    <Layout>
      <Navbar />
      <div className="container">
        <h1>Welcome to TaxGenius AI</h1>
        {taxOptimizationResponse && (
          <>
            <p>Your personalized tax-saving opportunities are:</p>
            <ul>
              {taxOptimizationResponse.opportunities.map((opportunity) => (
                <li key={opportunity.id}>{opportunity.description}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Layout>
  );
};

export default Homepage;