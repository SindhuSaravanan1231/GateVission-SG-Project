import { Component, OnInit } from '@angular/core';
import { TemplateRef, ViewChild,AfterViewInit, ElementRef } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegistrationService } from './registration.service';
import { MatSort } from '@angular/material/sort';
import * as XLSX from 'xlsx';
import flatpickr from "flatpickr";



@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
  standalone: false
})
export class AdminComponent implements OnInit{
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  userProfileSize = 1;
  inputValue: string = '';
  isPopupOpen = false;
  dialog: any;
  data: any;
  registrationForm: FormGroup;
  showForm = false;
  products: any[] = [];
  uniqueProducts: any[] = [];
  // dataSource = new MatTableDataSource(this.uniqueProducts);
  dataSource = new MatTableDataSource<any>();
  displayedColumns: string[] = ['sgid', 'name', 'mailid', 'validFrom', 'validTo','program', 'userProfile', 'status','actions'];
  columns = [
    { field: 'sgid', header: 'SG ID' },
    { field: 'firstName', header: 'Name' },
    { field: 'mailid', header: 'Mail ID' },
    { field: 'validFrom', header: 'Valid From' },
    { field: 'validTo', header: 'Valid To' },
    { field: 'userProfile', header: 'User Profile' },
    { field: 'status', header: 'Status' },
    { field: 'action', header: 'Action' },
  ];
  roles: string[] = [
    'Metriks Deployment Manager',
    'Metriks Deployment Engineer',
    'Matricks PLC Engineer',
    'Plant Manager',
    'plant management',
    'Plant Energy Champion',
    'Plant Process Champion',
    'Plant Automation Champion',
    'key users'
  ];
 
  fb: any;
  isEditMode: any;
  selectedProduct: any;
  display: boolean | undefined;
  today: string;

  

  constructor(
    private _fb: FormBuilder,
    private registrationService: RegistrationService
  ){
    const now = new Date();
    this.today = now.toISOString().split('T')[0];
    this.registrationForm = this._fb.group({
      firstName: '',
      lastName: '',
      sgid: '',
      mailid: '',
      validFrom: '',
      validTo: '',
      program:'',
      userProfile: '',
    });
  }
  ngOnInit(): void {
    this.uniqueProducts = [ ];
    this.dataSource.data = this.uniqueProducts;
    this.initializeForm();

    
    this.dataSource.filterPredicate = (data: any, filter: string): boolean => {
      const normalizedFilter = filter.trim().toLowerCase();
    
      const statusText = (data.status || '').toLowerCase() === 'disabled' ? 'disabled' : 'active';
    
      return (
        data.sgid?.toLowerCase().includes(normalizedFilter) ||
        data.firstName?.toLowerCase().includes(normalizedFilter) ||
        data.lastName?.toLowerCase().includes(normalizedFilter) ||
        data.mailid?.toLowerCase().includes(normalizedFilter) ||
        data.validFrom?.toLowerCase().includes(normalizedFilter) ||
        data.validTo?.toLowerCase().includes(normalizedFilter) ||
        data.program?.toLowerCase().includes(normalizedFilter) ||
        data.userProfile?.toLowerCase().includes(normalizedFilter) ||
        statusText.includes(normalizedFilter)
      );
    };

   
  }
  initializeForm() {
    this.registrationForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      sgid: ['', Validators.required],
      mailid: ['', [Validators.required, Validators.email]],
      validFrom: ['', Validators.required],
      validTo: ['', Validators.required],
      program: ['', Validators.required],
      userProfile: ['', Validators.required],
      status: ['Active'] 
    });
  }

disableUser(product: any) {
  const index = this.dataSource.data.findIndex(item => item.id === product.id);
  if (index !== -1) {
    this.dataSource.data[index].status = 'disabled';
    this.dataSource.data = [...this.dataSource.data]; 
    console.log(`User ${product.firstName} disabled.`);
  }
}

  
toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onFormSubmit() {
  if (this.registrationForm.valid) {
    
    const formData = this.registrationForm.value;
    formData.userProfile = this.selectedRole;

    if (this.isEditMode) {
      const index = this.dataSource.data.findIndex(item => item === this.selectedProduct);
      if (index !== -1) {
        formData.id = this.selectedProduct.id; 
        this.dataSource.data[index] = { ...this.selectedProduct, ...formData };
        this.dataSource.data = [...this.dataSource.data];
      }
    } else {
      formData.status = 'active';
      formData.id = Date.now();
      this.dataSource.data = [...this.dataSource.data, formData];
    }

    this.registrationForm.reset();
    this.showForm = false;
    this.selectedRole = '';
    this.isEditMode = false;
    this.selectedProduct = null;
  }
}


cancel(): void {
    this.registrationForm.reset();
    this.showForm = false;
  }



filterUniqueProducts() {
    const uniqueSet = new Set();
    this.uniqueProducts = this.uniqueProducts.filter((value, index, self) =>
      index === self.findIndex((t) => (
        t.sgid === value.sgid
      ))
    );
    
    console.log('Filtered unique products:', this.uniqueProducts);
  }
  
  

onEdit(product: any) {
    this.registrationForm.patchValue(product);
    this.selectedRole = product.userProfile;
    this.isEditMode = true;
    this.selectedProduct = product;
    this.showForm = true;
  }

applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  
// exportToExcel(): void {
//     const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dataSource.data);
//     const wb: XLSX.WorkBook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, 'Users');

//     XLSX.writeFile(wb, 'users_data.xlsx');
//   }

exportToExcel(): void {
  if (!this.dataSource.data || this.dataSource.data.length === 0) {
    
    console.warn('No data available to export.');
    return;
  }

  const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.dataSource.data);
  const wb: XLSX.WorkBook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Users');

  XLSX.writeFile(wb, 'users_data.xlsx');
}

ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    flatpickr("#validFrom", {
      minDate: "today",
      position: "below"
    });
  }

dropdownOpen = false;
selectedRole = '';


toggleDropdown() {
  this.dropdownOpen = !this.dropdownOpen;
}

closeDropdown() {
  setTimeout(() => this.dropdownOpen = false, 150);
}

// selectRole(role: string) {
//   this.selectedRole = role;
//   this.registrationForm.get('userProfile')?.setValue(role);
//   this.dropdownOpen = false;
// }

onSelectChange(event: Event) {
  const value = (event.target as HTMLSelectElement).value;
  this.registrationForm.get('program')?.setValue(value);
}

onProgramChange() {
  const programControl = this.registrationForm.get('program');
  if (programControl && programControl.value) {
    programControl.markAsTouched();  // to trigger validation
  }
}

selectRole(role: string) {
  this.selectedRole = role;
  this.registrationForm.get('userProfile')?.setValue(role);
  this.registrationForm.get('userProfile')?.markAsTouched();
  this.dropdownOpen = false;
}
onDateChange(): void {
  const selectedDate = this.registrationForm.get('validFrom')?.value;
  console.log('Selected Date:', selectedDate);

}

}
