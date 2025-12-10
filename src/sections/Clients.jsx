import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE } from '../api/config';

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await axios.get(`${API_BASE}/api/clients`);
        setClients(response.data);
      } catch (error) {
        console.error('Error fetching clients:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  return (
    <section id="clients" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">Our Clients</h2>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="text-center animate-pulse">
                <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/3 mx-auto mb-4"></div>
                <div className="h-4 bg-gray-300 rounded w-full"></div>
                <div className="h-4 bg-gray-300 rounded w-full mt-2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clients.length > 0 ? (
              clients.map((client) => (
                <div key={client.id || client._id} className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow duration-300">
                  <img 
                    src={client.image || 'https://via.placeholder.com/150'} 
                    alt={client.name} 
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-blue-100"
                  />
                  <h3 className="text-xl font-bold text-gray-800">{client.name}</h3>
                  <p className="text-blue-600 font-medium mb-4">{client.designation}</p>
                  <p className="text-gray-600 italic">"{client.description}"</p>
                </div>
              ))
            ) : (
               <div className="col-span-full text-center text-gray-500">
                 No clients found.
               </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Clients;
