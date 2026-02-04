import { Injectable } from '@nestjs/common';
import { initFirebaseAdmin, admin } from '../firebase-admin';

@Injectable()
export class AuthService {
  constructor() {
    initFirebaseAdmin();
  }

  async verifyToken(idToken: string) {
    try {
      const decoded = await admin.auth().verifyIdToken(idToken);
      return decoded;
    } catch (e) {
      throw e;
    }
  }
}
