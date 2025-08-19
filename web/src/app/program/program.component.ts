import { Component } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup,  FormArray, FormControl } from '@angular/forms';
import { trigger, state, style, transition, animate } from '@angular/animations';


@Component({
  selector: 'app-program',
  standalone: false,
  templateUrl: './program.component.html',
  styleUrl: './program.component.css',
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
export class ProgramComponent {
  
  projectData = {programName: '',addRole: '',};
  submittedData: any = null;
  activeTabIndex = 0;
  slideDirection: 'left' | 'right' = 'right';
  projectForm: FormGroup;
  editIndex: number | null = null;
  isEditing: boolean = false; 
  selectedRole: string = '';
  submittedDataList: any[] = [];
  selectedResponsibles = new Set<string>();
  projectData1 = {programName: '',addRole: '',};
  submittedData1: any = null;
  projectForm1: FormGroup;
  modules = ['Production', 'Quality'];
  submittedDataList1: any[] = [];
  editingIndex: { groupIndex: number; personIndex: number; originalRole: string } | null = null;
  editingIndex1: number | null = null;
  roles: string[] = [
    'IN 4.0 RM',
    'Metricks',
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
      programName: [''],
      addRole: ['']
    });
    this.projectForm1 = this.fb.group({
      programName: [''],
      addRole: ['']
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
    const { programName, addRole } = this.projectData;
    return programName.trim() !== '' && addRole.trim() !== '';
  }
  onCancel(): void {
    this.projectData = {
      programName: '',
      addRole: ''
    };
    this.submittedData = null;
    this.isEditing = false;
  }

  submitData(data: any) {
    this.submittedDataList.push(data);
  }
  
  toggleTab(index: number) {
    this.activeTabIndex = index;
  }
 
  editSelectedResponsibles(i: number): void {
    const group = this.submittedDataList[i];
    for (let j = 0; j < group.responsibleList.length; j++) {
      const key = `${i}-${j}`;
      if (this.selectedResponsibles.has(key)) {
        this.projectData = {
          programName: group.role,
          addRole: group.responsibleList[j]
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

  deleteData(index: number): void {
    const group = this.submittedDataList[index];

    group.responsibleList.forEach((_: string, j: number) => {
      const key = `${index}-${j}`;
      this.selectedResponsibles.delete(key);
    });
    this.submittedDataList.splice(index, 1);
  }

  onSubmit() {
    const newEntry = {
      role: this.projectData.programName.trim(),
      responsible: this.projectData.addRole.trim()
    };
  
    if (this.editingIndex) {
      const { groupIndex, personIndex, originalRole } = this.editingIndex;
      const originalGroup = this.submittedDataList.find(item => item.role === originalRole);
  
      if (originalGroup) {
     
        originalGroup.responsibleList.splice(personIndex, 1);
  
        if (originalGroup.responsibleList.length === 0) {
          this.submittedDataList = this.submittedDataList.filter(g => g !== originalGroup);
        } else {
          this.submittedDataList = [...this.submittedDataList];
        }
      }
  
     
      let targetGroup = this.submittedDataList.find(item => item.role === newEntry.role);
      if (targetGroup) {
        if (!targetGroup.responsibleList.includes(newEntry.responsible)) {
          targetGroup.responsibleList = [...targetGroup.responsibleList, newEntry.responsible];
        }
      } else {
        this.submittedDataList = [
          ...this.submittedDataList,
          {
            role: newEntry.role,
            responsibleList: [newEntry.responsible]
          }
        ];
      }
  
      this.editingIndex = null;
    } else {
     
      const existing = this.submittedDataList.find(item => item.role === newEntry.role);
      if (existing) {
        if (!existing.responsibleList.includes(newEntry.responsible)) {
          existing.responsibleList = [...existing.responsibleList, newEntry.responsible];
          this.submittedDataList = [...this.submittedDataList];
        }
      } else {
        this.submittedDataList = [
          ...this.submittedDataList,
          {
            role: newEntry.role,
            responsibleList: [newEntry.responsible]
          }
        ];
      }
    }
  
    
    this.projectData = {programName: '', addRole: '' };
    this.isEditing = false;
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
  const { programName, addRole } = this.projectData1;
  return programName.trim() !== '' && addRole.trim() !== '';
  
}
onCancel1(): void {
  this.projectData1 = {
    programName: '',
    addRole: ''
  };
  this.submittedData = null;
  this.isEditing = false;
}

submitData1(data: any) {
  this.submittedDataList.push(data);
}


onSubmit1() {
  const newEntry = {
    role: this.projectData1.programName.trim(),
    responsible: this.projectData1.addRole.trim()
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

  
  this.projectData1 = {programName: '', addRole: '' };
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
        programName: group.role,
        addRole: group.responsibleList[j]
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

deleteData1(index: number): void {
  const group = this.submittedDataList1[index];

  group.responsibleList.forEach((_: string, j: number) => {
    const key = `${index}-${j}`;
    this.selectedResponsibles.delete(key);
  });
  this.submittedDataList1.splice(index, 1);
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
