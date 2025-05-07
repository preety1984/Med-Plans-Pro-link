
import { adminDb } from '@/lib/firebaseAdmin';
import type { RenewalFormValues } from '@/schemas/renewalFormSchema';
import { FieldValue } from 'firebase-admin/firestore';

export async function saveRenewalData(data: RenewalFormValues): Promise<{ success: boolean; documentId?: string; error?: string }> {
  try {
    const renewalRef = await adminDb.collection('renewals').add({
      ...data,
      submittedAt: FieldValue.serverTimestamp(),
    });
    return { success: true, documentId: renewalRef.id };
  } catch (error) {
    console.error('Error saving renewal data to Firestore:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return { success: false, error: `Failed to save renewal data: ${errorMessage}` };
  }
}
