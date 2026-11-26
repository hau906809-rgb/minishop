import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <h3>🪑 MộcDecor</h3>
      <p>Kiến tạo không gian sống ấm áp & tinh tế cho ngôi nhà Việt.</p>
      <p>📍 Showroom: 128 Thảo Điền, TP. Thủ Đức, TP.HCM · ☎ 0900 888 666</p>
      <p><a routerLink="/products">Sản phẩm</a> · <a routerLink="/bai_viet">Cẩm nang</a> · <a routerLink="/gallery">Showroom</a></p>
      <small>© 2026 MộcDecor – Nội Thất & Decor Cao Cấp</small>
    </footer>`,
  styles: `
    .footer { background: #241f1c; color: #d6cec4; padding: 24px 16px; text-align: center; font-size: 13px; line-height: 1.6; }
    .footer h3 { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #ddb892; font-size: 20px; margin: 0 0 8px; }
    .footer p { margin: 4px 0; }
    .footer a { color: #ddb892; font-weight: 500; }
    .footer small { display: block; margin-top: 10px; opacity: 0.7; }
  `
})
export class Footer {}
