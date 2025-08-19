import { Component } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup,  FormArray, FormControl } from '@angular/forms';
import { trigger, state, style, transition, animate } from '@angular/animations';




@Component({
  selector: 'app-template',
  templateUrl: './template.component.html',
  styleUrl: './template.component.css',
  standalone: false,
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: '{{enterTransform}}', opacity: 0 }),
        animate('600ms ease-in', style({ transform: 'translateX(0)', opacity: 1 }))
      ], { params: { enterTransform: 'translateX(100%)' } }),
  
      transition(':leave', [
        animate('600ms ease-out', style({ transform: '{{leaveTransform}}', opacity: 0 }))
      ], { params: { leaveTransform: 'translateX(-100%)' } })
    ])
  ]
})
export class TemplateComponent {
  projectData = {projectName: '',business:'',production:'',quality:'',scdaVersion:'',addInfo:'',};
  submittedData: any = null;
  activeTabIndex = 0;
  slideDirection: 'left' | 'right' = 'right';
  projectForm: FormGroup;
  editIndex: number | null = null;
  isEditing: boolean = false; 
  selectedRole: string = '';
  submittedDataList: any[] = [];
  selectedResponsibles = new Set<string>();
  projectData1 = {role: '',responsible: '',};
  submittedData1: any = null;
  projectForm1: FormGroup;
  modules = ['Production', 'Quality'];
  submittedDataList1: any[] = [];
  editingIndex: { groupIndex: number; personIndex: number; originalRole: string } | null = null;
  editingIndex1: number | null = null;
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
  business: string[] = [
    'Glass',
    'Gypsum'
  ];
  formData1: any;
  formData: any;
  selectedModules: string[] = [];
  

  constructor(private cdr: ChangeDetectorRef,private fb: FormBuilder) {
    this.projectForm = this.fb.group({
      projectName: [''],
      business: [''],
      module: this.fb.array([]),
      scdaVersion:[''],
      addInfo:['']
    });
    this.projectForm1 = this.fb.group({
      role: [''],
      responsible: ['']
    });

  }

  onCheckboxChange(event: any) {
    
    const value = event.target.value;
    if (event.target.checked) {
      this.selectedModules.push(value);
    } else {
      this.selectedModules = this.selectedModules.filter(mod => mod !== value);
    }
  this.projectForm.get('module')?.setValue(this.selectedModules);
  }
  isFormComplete(): boolean {
    const projectName = this.projectForm.get('projectName')?.value || '';
    const business = this.projectForm.get('business')?.value || '';
    // const module = this.projectForm.get('module')?.value || '';
    const scdaVersion = this.projectForm.get('scdaVersion')?.value || '';
    const addInfo = this.projectForm.get('addInfo')?.value || '';
    return projectName.trim() !== '' && business.trim() !== '' && scdaVersion.trim() !== '' && addInfo.trim() !== ''  ;
  }
  onCancel(): void {
    this.projectForm.reset(); 
    this.selectedModules = [];
    this.submittedData = null;
    this.isEditing = false;
  }

  submitData(data: any) {
    this.submittedDataList.push(data);
  }
  
  toggleTab(index: number) {
    this.activeTabIndex = index;
  }
 
  editData(index: number): void {
  const dataToEdit = this.submittedDataList[index];
  this.projectForm.patchValue({
    projectName: dataToEdit.projectName,
    business: dataToEdit.business,
    module: dataToEdit.module,
    scdaVersion: dataToEdit.scdaVersion,
    addInfo: dataToEdit.addInfo
  });
  this.selectedModules = [...dataToEdit.module];
  this.isEditing = true;
  this.editingIndex1 = index;
  }

  deleteData(index: number): void {
    this.submittedDataList.splice(index, 1);
  }

  onSubmit() {
   if (this.projectForm.valid) {
      const formValue = this.projectForm.value;
      formValue.module = this.selectedModules;
      if (this.isEditing && this.editingIndex1 !== null) {
       
        this.submittedDataList[this.editingIndex1] = formValue;
      } else {
        
        this.submittedDataList.push(formValue);
      }
      this.projectForm.reset();
      this.selectedModules = [];
      this.isEditing = false;
    } else {
      console.log('Form is invalid');
    }
  }
  
toggleSelection1(i: number, j: number) {
  const key = `${i}-${j}`;
  if (this.selectedResponsibles.has(key)) {
    this.selectedResponsibles.delete(key);
  } else {
    this.selectedResponsibles.add(key);
  }
}

hasSelected(groupIndex: number): boolean {
  for (let j = 0; j < this.submittedDataList[groupIndex].responsibleList.length; j++) {
    if (this.selectedResponsibles.has(`${groupIndex}-${j}`)) {
      return true;
    }
  }
  return false;
}
setTab(index: number) {
  if (index !== this.activeTabIndex) {
    this.slideDirection = index === 0 ? 'left' : 'right';
    this.activeTabIndex = index;
  }
}
isFormComplete1(): boolean {
  const {  role, responsible } = this.projectData1;
  return role.trim() !== '' && responsible.trim() !== '';
  
}
onCancel1(): void {
  this.projectData1 = {
    role: '',
    responsible: ''
  };
  this.submittedData = null;
  this.isEditing = false;
}

submitData1(data: any) {
  this.submittedDataList.push(data);
}


onSubmit1() {
  const newEntry = {
    role: this.projectData1.role.trim(),
    responsible: this.projectData1.responsible.trim()
  };

  if (this.editingIndex) {
    const { groupIndex, personIndex, originalRole } = this.editingIndex;
    const originalGroup = this.submittedDataList1.find(item => item.role === originalRole);

    if (originalGroup) {
   
      originalGroup.responsibleList.splice(personIndex, 1);

      if (originalGroup.responsibleList.length === 0) {
        this.submittedDataList1 = this.submittedDataList1.filter(g => g !== originalGroup);
      } else {
        this.submittedDataList1 = [...this.submittedDataList1];
      }
    }

   
    let targetGroup = this.submittedDataList1.find(item => item.role === newEntry.role);
    if (targetGroup) {
      if (!targetGroup.responsibleList.includes(newEntry.responsible)) {
        targetGroup.responsibleList = [...targetGroup.responsibleList, newEntry.responsible];
      }
    } else {
      this.submittedDataList1 = [
        ...this.submittedDataList1,
        {
          role: newEntry.role,
          responsibleList: [newEntry.responsible]
        }
      ];
    }

    this.editingIndex = null;
  } else {
   
    const existing = this.submittedDataList1.find(item => item.role === newEntry.role);
    if (existing) {
      if (!existing.responsibleList.includes(newEntry.responsible)) {
        existing.responsibleList = [...existing.responsibleList, newEntry.responsible];
        this.submittedDataList1 = [...this.submittedDataList1];
      }
    } else {
      this.submittedDataList1 = [
        ...this.submittedDataList1,
        {
          role: newEntry.role,
          responsibleList: [newEntry.responsible]
        }
      ];
    }
  }

  
  this.projectData1 = { role: '', responsible: '' };
  this.isEditing = false;
}

toggleSelection2(i: number, j: number) {
  const key = `${i}-${j}`;
  if (this.selectedResponsibles.has(key)) {
    this.selectedResponsibles.delete(key);
  } else {
    this.selectedResponsibles.add(key);
  }
}


editSelectedResponsibles1(i: number) {
  const group = this.submittedDataList1[i];
  for (let j = 0; j < group.responsibleList.length; j++) {
    const key = `${i}-${j}`;
    if (this.selectedResponsibles.has(key)) {
      this.projectData1 = {
        role: group.role,
        responsible: group.responsibleList[j]
      };
      this.editingIndex = {
        groupIndex: i,
        personIndex: j,
        originalRole: group.role
      };
      this.selectedResponsibles.delete(key);
      this.isEditing = true;
      break;
    }
  }
}
deleteSelectedResponsibles1(i: number) {
  const group = this.submittedDataList1[i];
  const newList: string[] = [];
  group.responsibleList.forEach((person: string, j: number) => {
    const key = `${i}-${j}`;
    if (!this.selectedResponsibles.has(key)) {
      newList.push(person);
    } else {
      this.selectedResponsibles.delete(key);
    }
  });
  if (newList.length === 0) {
    this.submittedDataList1.splice(i, 1);
  } else {
    group.responsibleList = newList;
  }
  this.projectData1 = {
   role: group.role,
    responsible: ''
  };
  this.isEditing = true;
  this.cdr.detectChanges();
}

hasSelected1(groupIndex: number): boolean {
  for (let j = 0; j < this.submittedDataList1[groupIndex].responsibleList.length; j++) {
    if (this.selectedResponsibles.has(`${groupIndex}-${j}`)) {
      return true;
    }
  }
  return false;
}

}
