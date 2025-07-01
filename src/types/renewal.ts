
export interface RenewalApplication {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  planSelection: string;
  submissionDate: string; // This will be a formatted date string for display
  submissionTimestamp?: any; // To hold the Firestore Timestamp for sorting
}
