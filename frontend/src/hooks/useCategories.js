import { useState, useEffect } from 'react';
import axios from 'axios';
import { getApiUrl } from '../utils/api';

/**
 * Custom hook that fetches the full category hierarchy from the backend.
 * Returns { categories, loading, error }
 */
export default function useCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get(getApiUrl('/categories'))
            .then(res => {
                setCategories(res.data.categories || []);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    return { categories, loading, error };
}
