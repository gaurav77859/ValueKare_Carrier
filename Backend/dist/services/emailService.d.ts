interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}
export declare const sendEmail: (options: EmailOptions) => Promise<void>;
export declare const sendContactConfirmation: (email: string, name: string) => Promise<void>;
export declare const sendApplicationConfirmation: (email: string, name: string, jobTitle: string) => Promise<void>;
export declare const sendNewApplicationNotification: (applicantName: string, jobTitle: string) => Promise<void>;
export {};
//# sourceMappingURL=emailService.d.ts.map