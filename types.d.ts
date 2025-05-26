export interface Consular {
  id: string;
  title: string;  // Konsolosluğun adı
  rating: number; // konsolusluğun gidilme oranı
  description: string;  // Konsolosluk hakkında açıklama
  image: string;  // Konsolosluğun fotoğrafı
  madeBy?: string;
  architectural?: string;
  yearOfProd?: string;
  architecturalStyle?: string;
  originalUse?: string;
  todaysUse?: string;
  imageUrl?: string;
  detailed?: string;
}

export interface AuthCredentials {
  fullName: string;
  email: string;
  password: string;
}

export interface ConsularParams {
  title: string;  // Konsolosluğun adı
  description: string;  // Konsolosluk hakkında açıklama
  image: string;  // Konsolosluğun fotoğrafı
}

export interface VisitedConsularParams {
  consularId: string;
  userId: string;
}