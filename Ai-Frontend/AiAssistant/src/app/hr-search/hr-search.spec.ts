import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HrSearch } from './hr-search';

describe('HrSearch', () => {
  let component: HrSearch;
  let fixture: ComponentFixture<HrSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrSearch],
    }).compileComponents();

    fixture = TestBed.createComponent(HrSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
