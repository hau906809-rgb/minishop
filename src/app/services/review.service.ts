import { Injectable, signal } from '@angular/core';
import { Review } from '../models/product.model';

const REVIEWS_KEY = 'minishop_reviews';

const SEED_REVIEWS: Review[] = [
  { id: 1, productId: 1, author: 'Thu Hà', rating: 5, comment: 'Sofa ngồi cực êm, đường may chắc chắn và giao lắp đúng giờ!', createdAt: '2026-11-10T09:30:00.000Z' },
  { id: 2, productId: 1, author: 'Minh Khoa', rating: 4, comment: 'Màu vải be rất sang, hợp với phòng khách chung cư nhà mình.', createdAt: '2026-11-12T14:15:00.000Z' },
  { id: 3, productId: 2, author: 'Lan Phương', rating: 5, comment: 'Ghế thư giãn êm ái, chất da mềm mịn rất đáng tiền.', createdAt: '2026-11-14T16:00:00.000Z' }
];

@Injectable({ providedIn: 'root' })
export class ReviewService {
  reviews = signal<Review[]>(this.load());

  private load(): Review[] {
    try {
      const raw = localStorage.getItem(REVIEWS_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(SEED_REVIEWS));
    return [...SEED_REVIEWS];
  }

  getByProduct(productId: number): Review[] {
    return this.reviews().filter(r => r.productId === productId);
  }

  getAverage(productId: number): number {
    const list = this.getByProduct(productId);
    if (!list.length) return 0;
    return Number((list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1));
  }

  add(productId: number, author: string, rating: number, comment: string) {
    const item: Review = {
      id: Date.now(),
      productId,
      author: author.trim() || 'Khách hàng',
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString()
    };
    const next = [item, ...this.reviews()];
    this.reviews.set(next);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(next));
  }
}
