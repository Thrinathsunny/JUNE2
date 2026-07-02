export interface Credential {
    id: string;
    keyPrefix: string;
    status: string;
}

export interface Subscription {
    expiresAt: string;
    documentLimit: number;
    documentsUsed: number;
}

export interface Tenant {
    id: string;
    name: string;
    subscription: Subscription;
    apiCredentials: Credential[];
}