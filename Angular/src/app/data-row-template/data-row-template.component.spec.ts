import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataRowTemplateComponent } from './data-row-template.component';
import { AppModule } from '../app.module';

describe('DataRowTemplateComponent', () => {
  let component: DataRowTemplateComponent;
  let fixture: ComponentFixture<DataRowTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    })
      .compileComponents();

    fixture = TestBed.createComponent(DataRowTemplateComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('employee', { data: { ID: 1, FirstName: 'John' } });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
