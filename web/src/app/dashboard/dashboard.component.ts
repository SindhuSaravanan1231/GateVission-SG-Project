import { Component, Input, ViewChild, OnChanges, SimpleChanges, ElementRef, OnInit } from '@angular/core';
import { DashboardService } from '../dashboard/dashboard.service'; // Adjust the path as needed

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css'],
    standalone: false
})
export class DashboardComponent implements OnInit, OnChanges {
  @ViewChild('cardContainer') cardContainer!: ElementRef;
  @ViewChild('employeeScroll', { static: false }) employeeScroll!: ElementRef;
  @ViewChild('scrollContainer', { read: ElementRef }) scrollContainer!: ElementRef;
  @ViewChild('scrollWrapper', { static: false }) scrollWrapper!: ElementRef;
  @Input() progress: number = 4;
  @Input() max: number = 5;
  @Input() number: number = 5;

 
  startDate = new Date();
  filters = {
    in4orm: true,
    metriks: true
  };
  selectedMonth: Date = new Date();
  
  hold: number = 0;
  inProgress: number = 0;
  total: number = 0;
  holdPercent = (this.hold / this.total) * 100;
progressPercent = (this.inProgress / this.total) * 100;
  name: any = 'Vidhyasagar, G';
  managerName = '';
  canScrollLeft = false;
  canScrollRight = false;
  weeks = ['Week 5', 'Week 4', 'Week 3', 'Week 2', 'Week 1'];
  employees: any[] = [];
  showLeftArrow = false;
  scrollAmount = 150;
  showRightArrow = false;
  dropdownVisible1 = false;
 
  private selectedYear!: number;

  allProjects = [
    { name: 'IN4.0RM Haiphong', progress: 4, max: 5, stage: 'Build Sign-off', Edittime: 'Edited 1 Hour Ago' },
    { name: 'Metriks Robertsbridge', progress: 3, max: 5, stage: 'Obtain formal Business Signoff', Edittime: 'Edited 1 Hour Ago' },
    { name: 'In4.0rm LeamChabang', progress: 2, max: 5, stage: 'System is ready', Edittime: 'Edited Now' },
    { name: 'Metriks', progress: 1, max: 5, stage: 'UAT and KU training is done', Edittime: 'Edited Now' },
    { name: 'In4.0rm Matra', progress: 3, max: 5, stage: 'Obtain formalBusiness Signoff', Edittime: 'Edited Now' },
  ];


  toggleDropdown() {
    this.dropdownVisible1 = !this.dropdownVisible1;
  }

  projects: any[] = [];
  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.selectedMonth = new Date();
   
    this.total = this.allProjects.length;
    this.hold = this.allProjects.filter(p => p.progress === 1).length;
    this.inProgress = this.total - this.hold;
  
    // Must calculate after values are set
    this.holdPercent = (this.hold / this.total) * 100;
    this.progressPercent = (this.inProgress / this.total) * 100;
    this.applyFilter();
    this.fetchData();
  }
  
  

  ngOnChanges(changes: SimpleChanges): void {}
  applyFilter() {
    this.projects = this.allProjects.filter(project => {
      const name = project.name.toLowerCase();
      const showIn4orm = this.filters.in4orm && name.includes('in4.0rm');
      const showMetriks = this.filters.metriks && name.includes('metriks');
      return showIn4orm || showMetriks;
    });
  }
  fetchData() {
    const formattedMonth = this.selectedMonth.toISOString().slice(0, 7);
    this.dashboardService.getEmployeeData(formattedMonth).subscribe((data: any) => {
      this.managerName = data.manager;
      this.employees = data.employees;
      setTimeout(() => this.checkArrowVisibility(), 100);
    });
  }



  getFontColor(progress: number): string {
    switch (progress) {
      case 1: return 'Orange';
      case 2: return 'Green';
      case 3: return 'red';
      case 4: return 'blue';
      case 5: return '#6200ea';
      default: return 'black';
    }
  }
  
  avatars = [
    { img: '' },
    { img: '' },
    { img: '' },
    { img: '' },
    { img: '' }
  ];
  

  getProgressStyle(progress: number, max: number): string {
    const progressPercentage = (progress / max) * 100;
    let color = '#e0e0e0';
    switch (progress) {
      case 1: color = 'Orange'; break;
      case 2: color = 'Green'; break;
      case 3: color = 'red'; break;
      case 4: color = 'blue'; break;
      case 5: color = '#6200ea'; break;
    }
    return `conic-gradient(${color} 0% ${progressPercentage}%, #e0e0e0 ${progressPercentage}% 100%)`;
  }

  getStageStyle(stage: string): { [key: string]: string } {
    switch (stage) {
      case 'Build Sign-off': return { background: '#ffe6ff', color: '#ff00ff' };
      case 'Obtain formal Business Signoff': return { background: '#e6ffe6', color: '#00ff00' };
      case 'System is ready': return { background: '#ffe6e6', color: '#ff3333' };
      case 'UAT and KU training is done': return { background: '#e6ffe6', color: '#00ff00' };
      default: return { background: '#ffedcc', color: '#ffb833' };
    }
  }

  getColorClass(hour: number): string {
    if (hour > 30) return 'green';
    if (hour >= 10) return 'orange';
    if (hour < 10) return 'red';
    return 'gray';
  }

  ngAfterViewInit() {
    setTimeout(() => this.checkArrowVisibility(), 100);
  }

  ngAfterViewChecked() {
    this.checkArrowVisibility();
  }


  getScrollAmount(): number {
    const col = this.employeeScroll.nativeElement.querySelector('.employee-column');
    return col ? col.offsetWidth * 4 : 480;
  }

  checkArrowVisibility() {
    const container = this.employeeScroll?.nativeElement;
    if (container) {
      const scrollLeft = container.scrollLeft;
      const clientWidth = container.clientWidth;
      const scrollWidth = container.scrollWidth;

      this.canScrollLeft = scrollLeft > 0;
      this.canScrollRight = scrollLeft + clientWidth < scrollWidth - 1;
    }
  }

  changeMonth(offset: number) {
    const newMonth = new Date(this.selectedMonth);
    newMonth.setMonth(newMonth.getMonth() + offset);
    this.selectedMonth = newMonth;
    this.fetchData();
  }

  onMonthSelected(date: Date, datepicker?: any) {
    this.selectedMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    this.fetchData();
    if (datepicker) {
      datepicker.close(); // closes popup after selection
    }}

    formatMonthYear = (date: Date): string => {
      return new Intl.DateTimeFormat('en-US', {
        month: 'long',
        year: 'numeric'
      }).format(date);
    };
    
   
 
    
 


    chosenYearHandler(normalizedYear: Date): void {
      this.selectedYear = normalizedYear.getFullYear();
    }
    
    chosenMonthHandler(date: Date, datepicker: any): void {
      this.selectedMonth = new Date(date.getFullYear(), date.getMonth(), 1);
      this.fetchData();
      datepicker.close();
    }
    
    getDisplayValue(): string {
      return this.selectedMonth
        ? new Intl.DateTimeFormat('en-US', {
            month: 'long',
            year: 'numeric'
          }).format(this.selectedMonth)
        : '';
    }
    get getDisplayMonth(): string {
      return this.selectedMonth
        ? new Intl.DateTimeFormat('en-US', {
            month: 'long',
            year: 'numeric'
          }).format(this.selectedMonth)
        : 'Month Year';
    }

    scrollLeft() {
      this.scrollWrapper.nativeElement.scrollBy({ left: -250, behavior: 'smooth' });
    }
    
    scrollRight() {
      this.scrollWrapper.nativeElement.scrollBy({ left: 250, behavior: 'smooth' });
    }
  
    scrollLeft1() {
      const container = this.employeeScroll.nativeElement;
      const scrollAmount = this.getScrollAmount();
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setTimeout(() => this.checkArrowVisibility(), 300);
    }
  
    scrollRight1() {
      const container = this.employeeScroll.nativeElement;
      const scrollAmount = this.getScrollAmount();
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(() => this.checkArrowVisibility(), 300);
    }
  

    
  
  }
    