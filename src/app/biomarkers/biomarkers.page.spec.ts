import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BiomarkersPage } from './biomarkers.page';

describe('BiomarkersPage', () => {
  let component: BiomarkersPage;
  let fixture: ComponentFixture<BiomarkersPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BiomarkersPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
