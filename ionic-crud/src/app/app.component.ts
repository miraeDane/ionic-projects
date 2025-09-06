import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor() {}

  public selectedIndex = 0;
  public appPages = [
    {
      title: "Category",
      url: "/category",
      icon: "mail"
    },
    {
      title: "Person",
      url: "/person",
      icon: "mail"
    }
  ]
}
