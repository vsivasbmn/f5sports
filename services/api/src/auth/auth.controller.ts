import { Controller, Post, Req, Res, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('verify')
  async verify(@Req() req: any, @Res() res: any) {
    const authHeader = req.headers['authorization'] || '';
    const match = String(authHeader).match(/^Bearer\s+(.*)$/i);
    if (!match) return res.status(HttpStatus.UNAUTHORIZED).json({ message: 'Missing auth token' });
    const token = match[1];
    try {
      const decoded = await this.authService.verifyToken(token);
      return res.status(HttpStatus.OK).json({ decoded });
    } catch (e: any) {
      return res.status(HttpStatus.UNAUTHORIZED).json({ message: e.message || 'Invalid token' });
    }
  }
}
