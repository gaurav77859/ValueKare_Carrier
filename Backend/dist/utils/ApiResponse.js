"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponse = void 0;
// src/utils/ApiResponse.ts
class ApiResponse {
    constructor(success, message, data, meta) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.meta = meta;
    }
    static success(message, data, meta) {
        return new ApiResponse(true, message, data, meta);
    }
    static error(message) {
        return new ApiResponse(false, message);
    }
}
exports.ApiResponse = ApiResponse;
//# sourceMappingURL=ApiResponse.js.map