import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, ParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { TUI_DARK_MODE } from '@taiga-ui/core';
import { NgxExtendedPdfViewerComponent } from 'ngx-extended-pdf-viewer';
import { By } from '@angular/platform-browser';
import { PersonalDocs } from './personal-docs';
import * as fs from 'fs';
import * as path from 'path';

describe('PersonalDocs', () => {
  let component: PersonalDocs;
  let fixture: ComponentFixture<PersonalDocs>;
  let darkMode: WritableSignal<boolean>;
  let queryParamMap: BehaviorSubject<ParamMap>;

  beforeEach(async () => {
    darkMode = signal(false);
    queryParamMap = new BehaviorSubject(convertToParamMap({ doc: 'cv' }));

    await TestBed.configureTestingModule({
      imports: [PersonalDocs],
      providers: [
        { provide: TUI_DARK_MODE, useValue: darkMode },
        { provide: ActivatedRoute, useValue: { queryParamMap } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalDocs);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have access to IR_CV.pdf', () => {
    const cvPath = path.join(process.cwd(), 'public', 'IR_CV.pdf');
    const fileExists = fs.existsSync(cvPath);
    expect(fileExists).toBe(true);
  });

  it('should update the PDF viewer theme with dark mode', () => {
    const viewer = fixture.debugElement.query(
      By.directive(NgxExtendedPdfViewerComponent),
    ).componentInstance as NgxExtendedPdfViewerComponent;

    expect(viewer.theme()).toBe('light');
    expect(viewer.backgroundColor()).toBe('#f3f5f7');

    darkMode.set(true);
    fixture.detectChanges();

    expect(viewer.theme()).toBe('dark');
    expect(viewer.backgroundColor()).toBe('#141a22');
  });

  it('should select the PDF matching the document query parameter', () => {
    const viewer = fixture.debugElement.query(
      By.directive(NgxExtendedPdfViewerComponent),
    ).componentInstance as NgxExtendedPdfViewerComponent;

    expect(viewer.src()).toBe('IR_CV.pdf');

    queryParamMap.next(convertToParamMap({ doc: 'resume' }));
    fixture.detectChanges();

    expect(viewer.src()).toBe('IR_Resume.pdf');
  });
});
