export declare class ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    meta?: {
        page?: number;
        limit?: number;
        total?: number;
        totalPages?: number;
    };
    constructor(success: boolean, message: string, data?: T, meta?: {
        page?: number;
        limit?: number;
        total?: number;
        totalPages?: number;
    });
    static success<T>(message: string, data?: T, meta?: any): ApiResponse<T>;
    static error(message: string): ApiResponse;
}
//# sourceMappingURL=ApiResponse.d.ts.map