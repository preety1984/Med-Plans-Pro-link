
'use server';

import { z } from 'zod';
import { adminAuth, adminDb } from '@/lib/firebaseAdmin';
import { modalRegisterFormSchema } from '@/schemas/modalRegisterFormSchema';
import type { User } from '@/types/user';
import { Timestamp } from 'firebase-admin/firestore';

export async function registerUser(values: z.infer<typeof modalRegisterFormSchema>) {
    const validatedFields = modalRegisterFormSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: "Invalid registration fields." };
    }
    
    const { email, password, username, firstName, lastName, age, gender, address, city, country } = validatedFields.data;

    try {
        // Check if this will be the first user
        const usersCollection = adminDb.collection('users');
        const snapshot = await usersCollection.limit(1).get();
        const isFirstUser = snapshot.empty;

        const userRecord = await adminAuth.createUser({
            email,
            password,
            displayName: username,
        });

        const newUser: Omit<User, 'id'> = {
            email,
            name: `${firstName} ${lastName}`,
            username,
            firstName,
            lastName,
            age,
            gender,
            address,
            city,
            country,
            isAdmin: isFirstUser, // Make the first user an admin
            createdAt: new Date().toISOString(),
        };

        await adminDb.collection('users').doc(userRecord.uid).set({
            ...newUser,
            createdAt: Timestamp.fromDate(new Date(newUser.createdAt!))
        });

        return { success: "User registered successfully!", user: { ...newUser, id: userRecord.uid } };

    } catch (error: any) {
        console.error("FULL REGISTRATION ERROR:", JSON.stringify(error, null, 2));

        if (error.code === 'auth/email-already-exists') {
            return { error: "An account with this email address already exists." };
        }
        
        let detailedError = "An unknown error occurred during registration.";
        // Check for specific error codes or messages related to credential issues
        if (error.code === 'auth/internal-error' || error.message?.includes('access token') || error.message?.includes('Credential')) {
            detailedError = "Could not connect to Firebase. This is likely due to incorrect Firebase Admin credentials in your .env file. Please verify your FIREBASE_ADMIN_* variables are correct and restart your server.";
        } else {
            detailedError = error.message || detailedError;
        }

        return { error: `Registration failed: ${detailedError}` };
    }
}
