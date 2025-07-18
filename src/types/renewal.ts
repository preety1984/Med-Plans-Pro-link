
import type { Timestamp } from 'firebase/firestore';

export interface RenewalApplication {
  id: string;
  policyId: string; // Added policyId
  userId: string;
  fullName: string;
  email: string;
  address: string;
  phoneNumber: string;
  planSelection: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: Timestamp;
}

// For client-side display where timestamp is converted
export interface RenewalApplicationDisplay {
    id: string;
    policyId: string; // Added policyId
    userId: string;
    fullName: string;
    email: string;
    address: string;
    phoneNumber: string;
    planSelection: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    submissionDate: string;
}
