import { FamilyMember } from '../types';

export const familyMembers: FamilyMember[] = [
  {
    id: '1',
    name: 'To\'lamboy Bobo',
    role: 'Katta Bobo',
    birthDate: '1929-01-01',
    description: 'Bizning eng katta bobomiz, urush qatnashchisi bo‘lganlar. Sabr va matonat timsoli.',
    gender: 'male',
    spouseId: '2'
  },
  {
    id: '2',
    name: 'Miliho Buvi',
    role: 'Katta Buvi',
    birthDate: '1933-09-10',
    description: 'Dasturxonlari doim to‘kin, juda duo go‘y bo‘lgan polvon buvi.',
    gender: 'female',
    spouseId: '1'
  },
  {
    id: '3',
    name: 'Ahmatjon Bobo',
    role: 'Bobo',
    parentId: '1',
    birthDate: '1956-09-01',
    description: 'Hamisha farzandlar va nevaralar ardog‘ida yuradigan qadrdon bobomiz.',
    gender: 'male',
    spouseId: '4'
  },
  {
    id: '4',
    name: 'Matluba Buvi (Acham)',
    role: 'Buvi',
    birthDate: '1960-08-24',
    description: 'Mehribon buvijonimiz, shirintoy nevaralarining sevimli maslahatchisi.',
    gender: 'female',
    spouseId: '3'
  },
  {
    id: '5',
    name: 'Akmal Ota',
    role: 'Dada',
    parentId: '3',
    birthDate: '1982-06-24',
    description: 'Bizning boshimiz, hamisha adolatli va g‘amxo‘r dada. 2 qizi va 3 ta o\'g\'li bor.',
    gender: 'male',
    spouseId: '6'
  },
  {
    id: '6',
    name: 'Nozima Ona',
    role: 'Aya',
    birthDate: '1987-11-20',
    description: 'Oilamiz quyoshi, har bir kunimizni yorituvchi mehribon ona. 2 qizi va 3 ta o\'g\'li bor.',
    gender: 'female',
    spouseId: '5'
  },
  {
    id: '7',
    name: 'Oysha',
    role: 'Men (Oysha)',
    parentId: '5',
    birthDate: '2013-09-18',
    description: 'Darslarini a’lo baholarga o‘qiydigan, rasm chizishni yaxshi ko‘radigan quvnoq qizaloq.',
    gender: 'female'
  },
  {
    id: '8',
    name: 'Munisa',
    role: 'Eng katta farzand (Opa)',
    parentId: '5',
    birthDate: '2005-10-08',
    description: 'Oyshaning eng katta va mehribon opasi. Oilaning to‘ng‘ich farzandi.',
    gender: 'female'
  },
  {
    id: '9',
    name: 'Bilol',
    role: 'Aka',
    parentId: '5',
    birthDate: '2008-06-09',
    description: 'Oyshaning katta akasi, bilimdon va g‘amxo‘r aka.',
    gender: 'male'
  },
  {
    id: '10',
    name: 'Ali (Oli)',
    role: 'Uka',
    parentId: '5',
    birthDate: '2015-03-30',
    description: 'Oyshaning ukasi, juda sho‘x va harakatchan bola.',
    gender: 'male'
  },
  {
    id: '11',
    name: 'Abdurahmon',
    role: 'Uka',
    parentId: '5',
    birthDate: '2022-02-03',
    description: 'Kenja ukamiz, hammaning erkatoyi.',
    gender: 'male'
  },
  {
    id: '12',
    name: 'Anasxon Amaki',
    role: 'Amaki',
    parentId: '3',
    birthDate: '1985-03-19',
    description: 'Dadamning ukasi. 1 ta qizi va 4 ta o\'g\'li bor.',
    gender: 'male'
  },
  {
    id: '13',
    name: 'Mahmuda Amma',
    role: 'Katta amma',
    parentId: '3',
    birthDate: '1980-09-05',
    description: 'Dadamning katta singlisi. 4 qizi va 1 ta o\'g\'li bor.',
    gender: 'female'
  },
  {
    id: '14',
    name: 'Rislihon Amma',
    role: 'Kichkina amma',
    parentId: '3',
    birthDate: '1989-02-11',
    description: 'Dadamning kichik singlisi. 3 qizi va 1 ta o\'g\'li bor.',
    gender: 'female'
  },
  {
    id: '15',
    name: 'Muhamat Yusuf',
    role: 'Jiyan (Munisaning o\'g\'li)',
    parentId: '8',
    birthDate: '2025-03-19',
    description: 'Munisaning to‘ng‘ich o‘g‘li.',
    gender: 'male'
  }
];
