import createPersistStore from 'background/utils/persistStore';
import { passwordDecrypt, passwordEncrypt } from 'background/utils/password';

type AdminStore = {
  booted?: string | null;
};

class AdminService {
  store!: AdminStore;

  async init() {
    this.store = await createPersistStore<AdminStore>({
      name: 'admin',
      template: {
        booted: null,
      },
    });
  }

  async setAdminPassword(password: string) {
    const encrypted = await passwordEncrypt({ data: 'true', password });
    this.store.booted = encrypted;
  }

  async verifyAdminPassword(password: string): Promise<void> {
    const encryptedBooted = this.store?.booted;
    if (!encryptedBooted) {
      throw new Error('Admin password not set');
    }
    await passwordDecrypt({ password, encryptedData: encryptedBooted });
  }

  isAdminPasswordSet() {
    return !!this.store?.booted;
  }
}

export default new AdminService();
