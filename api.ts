import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.15.3:8080',
});

export const getItems = async () => {
  try {
    const response = await api.get('/items');
    return response.data;
  } catch (error) {
    console.error(error);
  }
};

export const addItem = async (item: any) => {
  try {
    const response = await api.post('/items', item);
    return response.data;
  } catch (error) {
    console.error(error);
  }
};
