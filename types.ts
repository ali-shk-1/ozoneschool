
export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
}
