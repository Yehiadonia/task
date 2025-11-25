import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginatedPosts } from './paginated-posts';

describe('PaginatedPosts', () => {
  let component: PaginatedPosts;
  let fixture: ComponentFixture<PaginatedPosts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginatedPosts],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginatedPosts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
