import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { runAllTsPractice } from './ts-practice/run-all';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('NewsFeed');

  ngOnInit(): void {
    runAllTsPractice();
  }
}
