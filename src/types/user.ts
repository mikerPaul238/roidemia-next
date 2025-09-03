export interface Creator {
    id?: string;
    createdAt?: string;
    userId?: string;
    coverImage?: string;
    introduction?: string;
    avatar?: string;
    studioId?: string;
    authorName?: string;
    name?: string;
    updatedAt?: string;
}

export interface FirebaseSetting {
    storageBucket: string;
    apiKey: string;
    messagingSenderId: string;
    appId: string;
    projectId: string;
    measurementId: string;
    authDomain: string;
}

export interface EnterpriseSetting {
    endpoint: string;
    disableEndButton: boolean;
    studioKey: string;
    firebaseConfig: FirebaseSetting;
    isPublic: boolean;
    openAPIKey: string;
}

export interface IUser {
    uid: string;
    email: string;
    emailVerified: boolean;
    displayName: string;
    photoURL: string;
    disabled: boolean;
    metadata: Metadata;
    customClaims: CustomClaims;
    tokensValidAfterTime: string;
    providerData: ProviderData[];
}

export interface CustomClaims {
    isEnterprise: boolean;
    plan: string;
    company: string;
}

export interface Metadata {
    lastSignInTime: string;
    creationTime: string;
    lastRefreshTime: string;
}

export interface ProviderData {
    uid: string;
    displayName: string;
    email: string;
    photoURL: string;
    providerId: string;
}

export interface FollowCountResponse {
    hasFollowed: boolean;
    chapterCount: number;
    followerCount: number;
    followingCount: number;
    information: Creator;
}
