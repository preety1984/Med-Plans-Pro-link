
'use server';

import { z } from 'zod';
import { adminDb } from '@/lib/firebaseAdmin';
import { renewalFormSchema } from '@/schemas/renewalFormSchema';
import { Timestamp } from 'firebase-admin/firestore';

export async function submitRenewal(userId: string, values: z.infer<typeof renewalFormSchema>) {
    const validatedFields = renewalFormSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: "Invalid form data." };
    }

    try {
        const newApplication = {
            userId,
            ...validatedFields.data,
            submittedAt: Timestamp.now(),
            status: 'Pending',
        };

        await adminDb.collection('renewalApplications').add(newApplication);

        return { success: "Renewal application submitted successfully!" };
    } catch (error) {
        console.error("Error submitting renewal application:", error);
        return { error: "Failed to submit renewal application." };
    }
}

export async function approveApplication(applicationId: string) {
    try {
        const appRef = adminDb.collection('renewalApplications').doc(applicationId);
        await appRef.update({ status: 'Approved' });
        return { success: `Application ${applicationId} has been approved.` };
    } catch (error) {
        console.error("Error approving application:", error);
        return { error: "Failed to approve application." };
    }
}

export async function rejectApplication(applicationId: string) {
    try {
        const appRef = adminDb.collection('renewalApplications').doc(applicationId);
        await appRef.update({ status: 'Rejected' });
        return { success: `Application ${applicationId} has been rejected.` };
    } catch (error) {
        console.error("Error rejecting application:", error);
        return { error: "Failed to reject application." };
    }
}
