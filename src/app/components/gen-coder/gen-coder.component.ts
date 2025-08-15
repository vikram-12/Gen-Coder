import { Component } from '@angular/core';
import { AiServicesService } from 'src/app/services/ai-services.service';

@Component({
  selector: 'app-gen-coder',
  templateUrl: './gen-coder.component.html',
  styleUrls: ['./gen-coder.component.css'],
})
export class GenCoderComponent {
  mode: 'explain' | 'generate' = 'explain';
  language = 'javascript';
  languages = ['javascript', 'python', 'typescript', 'java', 'c++'];
  inputText = '';
  responseText = '';
  loading = false;

  constructor(private ai: AiServicesService) {}

  submit() {
    if (!this.inputText.trim()) return;
    this.loading = true;
    this.ai
      .getAIResponse(this.mode, this.inputText, this.language)
      //this.ai.getMockRes()
      .subscribe({
        next: (res: any) => {
          try {
            this.responseText =
              res.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
          } catch (e) {
            this.responseText = 'Unexpected response format.';
            console.error(e);
          }
          this.ai.history.unshift({
            mode: this.mode,
            language: this.language,
            prompt: this.inputText,
            response: this.responseText,
            timestamp: new Date(),
          });

          this.loading = false;
        },
        error: (err) => {
          this.responseText = 'Error from API: ' + err.message;
          console.error('API Error:', err);
          this.loading = false;
        },
      });
  }

  copyToClipboard() {
    navigator.clipboard.writeText(this.responseText);
  }
}
