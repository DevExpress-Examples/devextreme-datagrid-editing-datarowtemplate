import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRowTemplateComponent } from './edit-row-template.component';
import { AppModule } from '../app.module';

describe('EditRowTemplateComponent', () => {
  let component: EditRowTemplateComponent;
  let fixture: ComponentFixture<EditRowTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    })
      .compileComponents();

    fixture = TestBed.createComponent(EditRowTemplateComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('employee', { data: { ID: 1, FirstName: 'John' } });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
