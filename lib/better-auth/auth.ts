import { betterAuth } from "better-auth";
import { mongodbAdapter} from "better-auth/adapters/mongodb";
import { connectToDatabase} from "@/database/mongoose";
import { nextCookies} from "better-auth/next-js";

let authInstance: ReturnType<typeof betterAuth> | null = null;

export const getAuth = async () => {
    if(authInstance) return authInstance;

    try {
        const mongoose = await connectToDatabase();
        
        // Check if MongoDB connection is available
        if (mongoose && mongoose.connection && mongoose.connection.db) {
            const db = mongoose.connection.db;
            
            authInstance = betterAuth({
                database: mongodbAdapter(db as any),
                secret: process.env.BETTER_AUTH_SECRET,
                baseURL: process.env.BETTER_AUTH_URL,
                emailAndPassword: {
                    enabled: true,
                    disableSignUp: false,
                    requireEmailVerification: false,
                    minPasswordLength: 8,
                    maxPasswordLength: 128,
                    autoSignIn: true,
                },
                plugins: [nextCookies()],
            });
            
            console.log('✅ Better Auth initialized with MongoDB');
        } else {
            // Fallback: Initialize without database (in-memory)
            console.warn('⚠️ MongoDB not available, using in-memory auth (data will not persist)');
            
            authInstance = betterAuth({
                secret: process.env.BETTER_AUTH_SECRET,
                baseURL: process.env.BETTER_AUTH_URL,
                emailAndPassword: {
                    enabled: true,
                    disableSignUp: false,
                    requireEmailVerification: false,
                    minPasswordLength: 8,
                    maxPasswordLength: 128,
                    autoSignIn: true,
                },
                plugins: [nextCookies()],
            });
        }
    } catch (error) {
        console.warn('⚠️ Database connection failed, using in-memory auth:', error.message);
        
        // Initialize without database as fallback
        authInstance = betterAuth({
            secret: process.env.BETTER_AUTH_SECRET,
            baseURL: process.env.BETTER_AUTH_URL,
            emailAndPassword: {
                enabled: true,
                disableSignUp: false,
                requireEmailVerification: false,
                minPasswordLength: 8,
                maxPasswordLength: 128,
                autoSignIn: true,
            },
            plugins: [nextCookies()],
        });
    }

    return authInstance;
}

export const auth = await getAuth();
