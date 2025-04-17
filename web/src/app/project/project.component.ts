import { Component, Input } from '@angular/core';
import { MatTabChangeEvent } from '@angular/material/tabs';

interface Team {
  name: string;
  members: string[];
  selected: boolean;
  editableMembers: boolean[];
  editableIndex: number | null;  
 
}

interface Criterion {
  criterion: string;
  description: string;
  
}

interface Gate {
  gateName: string;
  goal: string;
  environments: string[];
  criteriaByEnv: { [env: string]: { criterion: string; description: string }[] };
  expanded?: boolean;
}

@Component({
    selector: 'app-project',
    templateUrl: './project.component.html',
    styleUrls: ['./project.component.css'],
    standalone: false
})
export class ProjectComponent {

  @Input() tabs: any[] = []; 
  teamOptions = ['Project Team', 'Plant Team'];
  teamFormInputs: any[] = [];
  selectedTabIndex = 0;
  memberOptions: string[] = ['Metriks Deployment Manager','Metriks Deployment Engineer','Matricks PLC Engineer','Plant Manager',
                             'plant management','Plant Energy Champion','Plant Process Champion','Plant Automation Champion','key users'
  ];
  objectKeys = Object.keys;
  validatedTeams: Team[] = [];

  selectedTeamIndex: number = -1;
  selectedMembers: boolean[] = [];
  isValidated: boolean = false;
  templateName: string = '';
  showValidationCard: boolean = false;

  showError: boolean = false; 
  firstGateCreated = false; // Track whether first gate is created
firstSelectedEnvironments: string[] = []; // Remember first selection
  // gates: { goal: string; criteria: { criterion: string; description: string }[];expanded?: boolean; }[] = [];
  validatedGates: {
    
    goal: string;
    criteriaByEnv: {
      [env: string]: { criterion: string; description: string }[];
    };
    expanded?: boolean;
  }[] = [];
  
  showPlusButton: boolean[] = [];
  gates: any[] = [];

  isContentVisible: boolean = true;
  gatePlusVisibility: boolean[] = [];
  criterionPlusVisibility: boolean[]=[];
  
  showGatePopup = false;
  selectedEnvironments: { production: boolean; quality: boolean } = {
    production: false,
    quality: false
  };


  tabData = [
    { label: 'Team Tab', content: 'This is the Team Tab Content' },
    { label: 'Gate Tab', content: 'This is the Gate Tab Content' }
  ];

  addTeam() {
    this.teamFormInputs.push({ selectedTeam: '', inputs: [''] });
  
    setTimeout(() => {
      this.showScrollbar();
    }, 50); 
  }

  onKeydown(event: KeyboardEvent, teamIndex: number): void {
    const selectElement = event.target as HTMLSelectElement;
    const options = selectElement.options;
    let selectedIndex = selectElement.selectedIndex;
  
    if (event.key === 'ArrowDown') {
      if (selectedIndex < options.length - 1) {
        selectElement.selectedIndex = selectedIndex + 1;
      }
    }
    if (event.key === 'ArrowUp') {
      if (selectedIndex > 0) {
        selectElement.selectedIndex = selectedIndex - 1;
      }
    }
    this.teamFormInputs[teamIndex].selectedTeam = selectElement.value;
  }
  
  setDefaultGateName(index: number) {
    const gate = this.gates[index];
    if (!gate.gateName || gate.gateName.trim() === '') {
      gate.gateName = `Gate ${index +0}`;
    }
  }

  showScrollbar() {
    const leftSidePanel = document.querySelector('.left-side') as HTMLElement;
    if (leftSidePanel) {
      leftSidePanel.style.overflowY = 'scroll'; 
    }
  }

  onTabChange(event: any): void {
    this.selectedTabIndex = event.index;
  }
  
  onDropdownChange(index: number) {
    if (!this.teamFormInputs[index].inputs.length) {
      this.teamFormInputs[index].inputs.push('');
    }
  }
  getTabStyle(tabIndex: number) {
    return {
      'background-color': this.selectedTabIndex === tabIndex ? '#007bff' : 'black',
      'color': this.selectedTabIndex === tabIndex ? 'white' : 'white'
    };
  }
  
  addInputBox(index: number) {
    if (this.teamFormInputs[index].inputs.length < 10) { 
      this.teamFormInputs[index].inputs.push('');
    }
  }

  validateTeams() {
    let isValid = true;
    this.showError = false;
    this.isValidated = true;
    this.showValidationCard = true;
    this.teamFormInputs.forEach((team, teamIndex) => {
      if (!team.selectedTeam) {
        isValid = false;
        this.showError = true;
      }
  
      team.inputs.forEach((input: string, inputIndex: number) => {
        const inputElement = document.querySelector(
          `.team-form:nth-child(${teamIndex + 1}) .inputbox:nth-child(${inputIndex + 1})`
        ) as HTMLInputElement;
  
        if (!input.trim()) {
          isValid = false;
          if (inputElement) inputElement.classList.add('input-error');
        } else {
          if (inputElement) inputElement.classList.remove('input-error');
        }
      });
    });
  
    if (!isValid) {
      return;
    }
    this.validatedTeams = this.teamFormInputs.map((team) => ({
      name: team.selectedTeam,
      members: team.inputs.filter((member: string) => member.trim() !== ''),
      selected: false,
      editableMembers: new Array(team.inputs.length).fill(false),  
      editableIndex: null,  
    }));
    this.isValidated = true;
    if (this.validatedTeams.length > 0) {
      this.validatedTeams[0].selected = true;
      this.onTeamSelectionChange(0);
    }
    this.showError = false;
  }
  
  

  canValidate(): boolean {
    return this.teamFormInputs.some(
      (team) =>
        team.selectedTeam &&
        team.inputs.length > 0 &&
        team.inputs.every((input: string) => input.trim() !== '')
    );
  }
  

  cancel() {
    this.teamFormInputs = [];
    this.validatedTeams = [];
    this.selectedTeamIndex = -1;
    this.selectedMembers = [];
    this.isValidated = false;
    this.showError = false;
    this.gates = [];
    this.validatedGates=[];
    this.selectedEnvironments = { production: false, quality: false };
    this.firstSelectedEnvironments = [];
    this.firstGateCreated = false;
  }


  editTeam(index: number) {
    const team = this.validatedTeams[index];
    team.editableIndex = 0;  
    team.editableMembers = team.members.map((_, i) => i === team.editableIndex);
    this.isValidated = true;
  
    console.log('Editing Team:', this.validatedTeams[index]);
    team.selected = true;
    if (this.selectedTeamIndex !== -1) {
      const selectedTeam = this.validatedTeams[this.selectedTeamIndex];
      console.log('Editing team:', selectedTeam);
  
      if (selectedTeam.editableMembers.length) {
        selectedTeam.editableMembers.forEach((isEditable, memberIndex) => {
          if (isEditable) {
            this.teamFormInputs[this.selectedTeamIndex].inputs[memberIndex] = selectedTeam.members[memberIndex];
          }
        });
      }
    }
  }
  
  
  deleteTeam(index: number) {
    this.validatedTeams.splice(index, 1);
    if (this.validatedTeams.length === 0) {
      this.isValidated = false;
      this.selectedTeamIndex = -1;
      this.selectedMembers = [];
      this.teamFormInputs = [];
    }
    setTimeout(() => {}, 0);
  }

  deleteInputBox(teamIndex: number) {
    
    if (this.teamFormInputs[teamIndex].inputs.length > 1) {
      this.teamFormInputs[teamIndex].inputs.pop();
    }}

  onTeamSelectionChange(index: number) {
    const selectedTeam = this.validatedTeams[index];

  if (selectedTeam.selected) {
    this.validatedTeams.forEach((team, i) => {
      if (i === index) {
        team.selected = !team.selected;
      } else {
        team.selected = false; 
      }
    });
    console.log("Selected Team:", selectedTeam.name);
    console.log("Members:", selectedTeam.members);
  }
  }

 
  toggleMemberSelection(memberIndex: number) {
    this.selectedMembers[memberIndex] = !this.selectedMembers[memberIndex];
  }
  trackByIndex(index: number, obj: any): any {
    return index;
  }
  

  updateInputValue(teamIndex: number, inputIndex: number, value: string) {
    this.teamFormInputs[teamIndex].inputs[inputIndex] = value;
  }
 
  validatetemplate() {
    console.log('Validate button clicked!');
  
    if (this.gates.length === 0) {
      this.showError = true;
      console.log('Validation failed: No gates available.');
      return;
    }
  
    this.validatedGates = this.gates.map(gate => ({
      gateName: gate.gateName,
      goal: gate.goal?.trim() || "Untitled Goal",
      criteriaByEnv: gate.criteriaByEnv,
      expanded: false
    }));
  
    console.log("Validated Gates:", this.validatedGates);
    this.showError = false;
    this.showValidationCard = true;
  }
  

  

  logCriteria(gateIndex: number, criterionIndex: number) {
    console.log(`Gate ${gateIndex}, Criterion ${criterionIndex}:`, this.gates[gateIndex].criteria[criterionIndex]);
  }

  toggleGate(i: number) {
    this.gates[i].expanded = !this.gates[i].expanded;
  }

  togglePlusButtonVisibility(index: number) {
    this.gatePlusVisibility[index] = !this.gatePlusVisibility[index];
  }
 
  addGate() {
    console.log("Adding a new gate...");
    this.gates.push({ goal: '', criteria: [] });
    console.log('Gates:', this.gates);
  }
 

  adddGate() {
    if (!this.firstGateCreated) {
      this.showGatePopup = true; // Show popup first time
    } else {
      this.pushGateFromSavedEnvironments();
    }
  }

  confirmGateSelection() {
    const selectedEnvs = [];
  
    if (this.selectedEnvironments.production) {
      selectedEnvs.push('Production');
    }
  
    if (this.selectedEnvironments.quality) {
      selectedEnvs.push('Quality');
    }
  
    if (selectedEnvs.length === 0) {
      return;
    }
  
    const criteriaByEnv: any = {};
    for (const env of selectedEnvs) {
      criteriaByEnv[env] = [
        { criterion: '', description: '' }
      ];
    }
  
    this.gates.push({
      gateName: '',
      goal: '',
      environments: selectedEnvs,
      criteriaByEnv: criteriaByEnv
    });
  
    this.showGatePopup = false;
  
    // Reset selections
    this.selectedEnvironments = { production: false, quality: false };
  }
  

  
  pushGateFromSavedEnvironments() {
    const criteria: Criterion[] = this.firstSelectedEnvironments.map(env => ({
      environment: env,
      criterion: '',
      description: ''
    }));

    this.gates.push({
      gateName: '',
      goal: '',
      environments: [...this.firstSelectedEnvironments],
      criteria
    });
  }
  
  addCriterion(gateIndex: number, environment: string) {
    this.gates[gateIndex].criteriaByEnv[environment].push({
      criterion: '',
      description: ''
    });
  }
  }
  
  
  

