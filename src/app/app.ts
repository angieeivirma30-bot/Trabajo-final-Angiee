import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private router = inject(Router);

  ngOnInit(): void {
    const lastRoute = localStorage.getItem('lastVisitedRoute');

    if (lastRoute && lastRoute !== '/') {
      this.router.navigateByUrl(lastRoute);
    }

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        localStorage.setItem('lastVisitedRoute', event.urlAfterRedirects);
      });
  }
}