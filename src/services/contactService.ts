'use server';

import { adminDb } from '@/lib/firebaseAdmin';
import type { ContactFormValues } from '@/schemas/contactFormSchema';
import { FieldValue } from 'firebase-admin/firestore';

export async function saveContactMessage(data: ContactFormValues): Promise<{ success: boolean; documentId?: string; error?: string }> {
  try {
    const contactMessageRef = await adminDb.collection('contactMessages').add({
      ...data,
      submittedAt: FieldValue.serverTimestamp(),
    });
    return { success: true, documentId: contactMessageRef.id };
  } catch (error) {
    console.error('Error saving contact message to Firestore:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return { success: false, error: `Failed to save contact message: ${errorMessage}` };
  }
}
