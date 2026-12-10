
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { DashboardService } from '../../services/dashboard';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  vulnerabilityCount = 0;
  criticalCount = 0;
  highCount = 0;
  mediumCount = 0;
  lowCount = 0;
  resolvedCount = 0;

  isLoading = true;
  errorMessage = '';

  // Get the logged-in user's full username
  username = sessionStorage.getItem('basic_username') || 'User';

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    forkJoin({
      total: this.dashboardService.getVulnerabilityCount(),
      critical: this.dashboardService.getVulnerabilitiesBySeverity('CRITICAL'),
      high: this.dashboardService.getVulnerabilitiesBySeverity('HIGH'),
      medium: this.dashboardService.getVulnerabilitiesBySeverity('MEDIUM'),
      low: this.dashboardService.getVulnerabilitiesBySeverity('LOW'),
      resolved: this.dashboardService.getResolvedCount()
    }).subscribe({

      next: (responses) => {

        this.vulnerabilityCount =
          responses.total.total_vulnerabilities ?? 0;

        this.criticalCount =
          responses.critical.total ??
          responses.critical.total_vulnerabilities ?? 0;

        this.highCount =
          responses.high.total ??
          responses.high.total_vulnerabilities ?? 0;

        this.mediumCount =
          responses.medium.total ??
          responses.medium.total_vulnerabilities ?? 0;

        this.lowCount =
          responses.low.total ??
          responses.low.total_vulnerabilities ?? 0;

        this.resolvedCount =
          responses.resolved.total ?? 0;

        this.isLoading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        this.errorMessage = 'Unable to load vulnerability data.';
        this.isLoading = false;

        this.cdr.detectChanges();

        console.error('Dashboard error:', error);
      }

    });
  }
}
