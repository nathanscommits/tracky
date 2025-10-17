import { AuthUser } from '../types';
export declare class AuthService {
    static register(email: string, password: string): Promise<{
        user: AuthUser;
        token: string;
        tracky: any;
    }>;
    static login(email: string, password: string): Promise<{
        user: AuthUser;
        token: string;
        tracky: any;
    }>;
    static changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void>;
}
//# sourceMappingURL=auth.service.d.ts.map