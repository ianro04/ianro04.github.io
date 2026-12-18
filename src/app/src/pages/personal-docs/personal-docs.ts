import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { TUI_DARK_MODE } from '@taiga-ui/core';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';

@Component({
  imports: [NgxExtendedPdfViewerModule],
  selector: 'app-personal-docs',
  templateUrl: './personal-docs.html',
  styles: `
    :host {
      display: block;
      flex: 1;
      background-color: var(--app-page-bg);
    }
  `
})
export class PersonalDocs {
  private readonly darkMode = inject(TUI_DARK_MODE);
  private readonly queryParams = toSignal(inject(ActivatedRoute).queryParamMap);
  protected readonly documentSource = computed(() =>
    this.queryParams()?.get('doc') === 'resume'
      ? 'IR_Resume.pdf'
      : 'IR_CV.pdf',
  );
  protected readonly viewerTheme = computed(() =>
    this.darkMode() ? 'dark' : 'light',
  );
  protected readonly viewerBackground = computed(() =>
    this.darkMode() ? '#141a22' : '#f3f5f7',
  );
}
