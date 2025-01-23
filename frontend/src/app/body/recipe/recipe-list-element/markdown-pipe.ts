import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Pipe({ name: 'markdown', standalone: true })
export class MarkdownPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string): any {
    const html = this.parseMarkdown(value);
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  private parseMarkdown(text: string): string {
    return text.replace(/\n/g, '<br>');
  }
}
