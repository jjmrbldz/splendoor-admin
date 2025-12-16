export interface Review {
  id: number;
  content: string;
  rating: string; // e.g. "4.2"
  client: ReviewUser;
  caregiver: CaregiverReviewUser;
  createdAt: string; // ISO date string
}

export interface ReviewUser {
  userId: number;
  firstName: string;
  lastName: string;
  avatar: string;
}

export interface CaregiverReviewUser extends ReviewUser {
  reviewRating: string; // e.g. "0.0"
  reviewCount: number;
}