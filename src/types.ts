export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  birthDate?: string;
  description: string;
  photo?: string;
  parentId?: string; // Links to the parent node
  spouseId?: string; // Links to the partner
  gender: 'male' | 'female';
}
