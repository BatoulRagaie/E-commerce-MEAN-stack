export interface User {
  _id: string;
  firstName: string;
    lastName: string;
    email: string;
}


export interface TestimonialBase {
  feedback: string;
  rating: number;
}

export interface Testimonial extends TestimonialBase{
  _id: string;
    isApproved: boolean;
    isRead: boolean;
    isDeleted: boolean;
  user: User;
  createdAt: Date;
}

export interface TestimonialResponse{
    message: string;
    data?: Testimonial;
}
export interface TestimonialsResponse{
    message: string;
    data?: Testimonial[];
}