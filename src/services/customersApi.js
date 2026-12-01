import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

export const getCustomers = async () => {
  const { data } = await api.get('/users?limit=30');
  return data.users;
};


export const getCustomerById = async (id) => {
  const { data } = await api.get(`/users/${id}`);
  return data;
}



export const mapUser = (u, index) => ({
  id: String(u.id),
  name: `${u.firstName} ${u.lastName}`,
  initials: `${u.firstName?.[0] ?? ''}${u.lastName?.[0] ?? ''}`.toUpperCase(),
  email: u.email,
  phone: u.phone,
  status: index % 4 === 0 ? 'Inactive' : 'Active',
  joined: new Date(Date.now() - index * 86400000).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  }),
});