import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environment';

@Injectable({
  providedIn: 'root',
})
export class AiServicesService {
  constructor(private http: HttpClient) {}
  history: any[] = [];
  private apiKey = environment.API_KEY; //create env file add your own key to work
  private apiUrl =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

  getAIResponse(mode: 'explain' | 'generate', input: string, language: string) {
    const systemPrompt =
      mode === 'explain'
        ? `Explain the following ${language} code:\n\n${input}`
        : `Generate a ${language} code snippet based on this description:\n\n${input}`;

    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    const body = {
      contents: [
        {
          parts: [
            {
              text: systemPrompt,
            },
          ],
        },
      ],
    };

    return this.http.post(`${this.apiUrl}?key=${this.apiKey}`, body, {
      headers,
    });
  }

  getMockRes() {
    return this.http.get('./assets/ans.json');
  }
}
