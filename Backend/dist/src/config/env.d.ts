export declare const config: {
    nodeEnv: string;
    port: number;
    mongodb: {
        uri: string;
    };
    jwt: {
        secret: string;
        expiresIn: string;
    };
    admin: {
        email: string | undefined;
        password: string | undefined;
    };
    cloudinary: {
        cloudName: string | undefined;
        apiKey: string | undefined;
        apiSecret: string | undefined;
    };
    smtp: {
        host: string | undefined;
        port: number;
        user: string | undefined;
        pass: string | undefined;
        from: string | undefined;
    };
    frontendUrl: string;
    rateLimit: {
        windowMs: number;
        max: number;
    };
};
//# sourceMappingURL=env.d.ts.map