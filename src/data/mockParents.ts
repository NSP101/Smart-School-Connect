import { Parent } from '../types';

export const mockParents: Parent[] = [
  {
    id: 'PAR001',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '9876500001',
    occupation: 'Software Engineer',
    childrenIds: ['STU001', 'STU005'],
    address: '42, Lotus Lane, Green Valley, Bangalore - 560001',
    status: 'Active',
  },
  {
    id: 'PAR002',
    name: 'Suresh Singh',
    email: 'suresh.singh@email.com',
    phone: '9876500002',
    occupation: 'Business Owner',
    childrenIds: ['STU002'],
    address: '15, Rose Garden, Green Valley, Bangalore - 560002',
    status: 'Active',
  },
  {
    id: 'PAR003',
    name: 'Mahesh Verma',
    email: 'mahesh.verma@email.com',
    phone: '9876500003',
    occupation: 'Doctor',
    childrenIds: ['STU003'],
    address: '8, Mango Street, Green Valley, Bangalore - 560003',
    status: 'Active',
  },
  {
    id: 'PAR004',
    name: 'Ramesh Sharma',
    email: 'ramesh.sharma@email.com',
    phone: '9876500004',
    occupation: 'Chartered Accountant',
    childrenIds: ['STU004'],
    address: '23, Palm Avenue, Green Valley, Bangalore - 560004',
    status: 'Active',
  },
  {
    id: 'PAR005',
    name: 'Sunil Nair',
    email: 'sunil.nair@email.com',
    phone: '9876500005',
    occupation: 'Government Officer',
    childrenIds: ['STU006'],
    address: '11, Orchid Enclave, Green Valley, Bangalore - 560006',
    status: 'Active',
  },
];

export const getParentById = (id: string) => mockParents.find(p => p.id === id);
