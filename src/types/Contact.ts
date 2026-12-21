
export type ContactCategory = "Mentor" | "Judge" | "Sponsor";

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  category: ContactCategory;
  organization: string;
  designation: string;
  isFavorite: boolean;
  color: string;
}
