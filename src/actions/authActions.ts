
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
        if (error.code === 'auth/email-already-exists') {
            return { error: "An account with this email address already exists." };
        }
        console.error("Error registering user:", error);
        // Provide a more descriptive error for easier debugging
        const errorMessage = error.message || "An unknown error occurred during registration.";
        return { error: `Failed to register user: ${errorMessage}. Please ensure server environment is configured correctly.` };
    }
}
