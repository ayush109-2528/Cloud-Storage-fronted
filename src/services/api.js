import axios from 'axios';
import { supabase } from '../supabaseClient';

const API_URL = 'https://cloud-storage-orcin.vercel.app/api';

// Helper to get current auth token from Supabase
const getAuthHeader = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return {
        headers: {
            Authorization: `Bearer ${session?.access_token}`
        }
    };
};

export const api = {
    // Get folder contents
    getFolder: async (folderId) => {
        try {
            const config = await getAuthHeader();
            // Pass 'null' string if folderId is actually null, backend handles it
            const idParam = folderId || 'null';
            const res = await axios.get(`${API_URL}/folders/${idParam}`, config);
            return res.data; 
        } catch (error) {
            console.error("API Error:", error);
            throw error;
        }
    },

    // Create a new folder
    createFolder: async (parentId, name) => {
        const config = await getAuthHeader();
        const res = await axios.post(`${API_URL}/folders`, { name, parentId }, config);
        return res.data;
    },

    // Upload a file
    uploadFile: async (folderId, file) => {
        const config = await getAuthHeader();
        const formData = new FormData();
        formData.append('file', file);
        // Important: Append folderId so backend knows where to put it
        formData.append('folderId', folderId || 'null');
        
        // Remove 'Content-Type' header to let browser set multipart boundary automatically
        // But keep Authorization
        const res = await axios.post(`${API_URL}/files/upload`, formData, config);
        return res.data;
    }
};