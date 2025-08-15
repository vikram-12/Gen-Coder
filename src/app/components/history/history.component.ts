import { Component, Input, OnInit } from '@angular/core';
import { AiServicesService } from 'src/app/services/ai-services.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css'],
})
export class HistoryComponent implements OnInit {
  history: any[] = [];
  constructor(private ai: AiServicesService) {}
  ngOnInit() {
    this.history = this.ai.history;
    console.log(this.history);
  }
}
