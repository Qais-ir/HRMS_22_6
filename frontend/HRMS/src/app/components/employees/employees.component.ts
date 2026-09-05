import { Component, ElementRef, ViewChild } from '@angular/core';
import { Employee } from '../../interfaces/employee.interface';
import { CommonModule, DatePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { ConfirmationDialogComponent } from '../../shared-components/confirmation-dialog/confirmation-dialog.component';
import { HttpEmployeesService } from '../../services/http.employees.service';
import { Observable } from 'rxjs';
import { List } from '../../interfaces/list.inteface';
import { HttpDepartmentsService } from '../../services/http.departments.service';
import { HttpLookupsService } from '../../services/http.lookups.service';
import { LookupMajorCodes } from '../../enums/lookup-enums';
import { ChangeDetectorRef } from '@angular/core';
import { isActive } from '@angular/router';

@Component({
  selector: 'app-employees',
  imports: [CommonModule, ReactiveFormsModule, NgxPaginationModule, ConfirmationDialogComponent],
  providers: [DatePipe],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css',
})
export class EmployeesComponent {

  constructor(private _datePipe: DatePipe,
    private _httpEmployees: HttpEmployeesService,
    private _httpDepartments: HttpDepartmentsService,
    private _httpLookups: HttpLookupsService,
    private _cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit(){
   // debugger;
    this.loadPositionsList();
    this.loadEmployees();
    this.checkRole();
  }

  ngAfterViewInit(){
    //debugger;
  }

  // documnet.getElementById("closeModal")
  @ViewChild('closeModal') closeModal: ElementRef | undefined;

  paginationConfig = { itemsPerPage: 5, currentPage: 1 };

  showConfirmationDialog: boolean = false;
  employeeIdToBeDeleted: number | null = null;

  deleteDialogTitle: string = "Employee Delete Confirmation";
  deleteDialogBody: string = "Are you sure you want to delete this employee?";

  employeesTableColumns: string[] = [
    "Name",
    "Position",
    "BirthDate",
    "Status",
    "Email",
    "Salary",
    "Department",
    "Manager",
  ];

  employees: Employee[] = [];


  employeeForm: FormGroup = new FormGroup({
    id: new FormControl(null),
    firstName: new FormControl(null, [Validators.required]),
    lastName: new FormControl(null, [Validators.required]),
    birthDate: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    salary: new FormControl(null),
    phoneNumber: new FormControl(null, [Validators.required]),
    startDate: new FormControl(null, [Validators.required]),
    endDate: new FormControl(null),
    departmentId: new FormControl(null),
    positionId: new FormControl(null),
    managerId: new FormControl(null),
    isActive: new FormControl(false, [Validators.required]),
  });

  searchForm: FormGroup = new FormGroup({
    name: new FormControl(null),
    positionId: new FormControl(null),
    isActive: new FormControl(null)
  });


  departments: List[] = [];

  positions: List[] = [];

  managers: List[] = [];

  employeeStatus = [
    {value: null, name : "Select Status"},
    {value: true, name : "Active"},
    {value: false, name : "Inactive"},
  ];

  actionButtonDisabled : boolean = false;

  loadSaveDialog(empId?: number) {
    this.resetForm();
    this.loadManagersList(empId);
    this.loadDepartmentsList();
    this.loadPositionsList();
  }

  loadManagersList(empId?: number) {

    this.managers = [
      { id: null, name: "Select Manager" }
    ];

    this._httpEmployees.getManagers(empId).subscribe({
      next: (res: any) => {
        if (res?.length > 0) {
          res.forEach((x: any) => {
            let manager: List = { id: x.id, name: x.name };
            this.managers.push(manager);
          });

          this._cdr.detectChanges();
        }
      },
      error: err => {
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })
  }

  loadDepartmentsList() {
    this.departments = [
      { id: null, name: "Select Department" }
    ];

    this._httpDepartments.getDepartmentsList().subscribe({
      next: (res: any) => {
        if (res?.length > 0) {
          res.forEach((x: any) => {
            let department: List = { id: x.id, name: x.name };
            this.departments.push(department);
          });

          this._cdr.detectChanges();
        }
      },
      error: err => {
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })
  }

  loadPositionsList() {
    this.positions = [
      { id: null, name: "Select Poistion" }
    ];

    this._httpLookups.getByMajorCode(LookupMajorCodes.EmployeePositions).subscribe({
      next: (res: any) => {
        if (res?.length > 0) {
          res.forEach((x: any) => {
            let position: List = { id: x.id, name: x.name };
            this.positions.push(position);
          });

          this._cdr.detectChanges();

        }
      },
      error: err => {
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })
  }

  loadEmployees() {

    let searchObj = {
      name: this.searchForm.value.name,
      positionId: this.searchForm.value.positionId,
      isActive: this.searchForm.value.isActive
    };

    this.employees = [];
    this._httpEmployees.getByCriteria(searchObj).subscribe({
      next: (res: any) => {// successful
        if (res?.length > 0) {

          res.forEach((x: any) => {
            let employee: Employee = {
              id: x.id,
              firstName: x.firstName,
              lastName: x.lastName,
              phoneNumber: x.phoneNumber,
              birthDate: x.birthDate,
              isActive: x.isActive,
              startDate: x.startDate,
              endDate: x.endDate,
              positionId: x.positionId,
              positionName: x.positionName,
              departmentId: x.departmentId,
              departmentName: x.departmentName,
              managerId: x.managerId,
              managerName: x.managerName,
              userId: x.userId,
              email: x.email,
              salary: x.salary
            }

            this.employees.push(employee);
          });

          this._cdr.detectChanges();
        }
      },
      error: err => { // Failed
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })
  }


  saveEmployee() {

    let emp: Employee = {
      id: this.employeeForm.value.id ?? 0,
      firstName: this.employeeForm.value.firstName,
      lastName: this.employeeForm.value.lastName,
      email: this.employeeForm.value.email,
      birthDate: this.employeeForm.value.birthDate,
      salary: this.employeeForm.value.salary,
      phoneNumber: this.employeeForm.value.phoneNumber,
      startDate: this.employeeForm.value.startDate,
      endDate: this.employeeForm.value.endDate,
      departmentId: this.employeeForm.value.departmentId,
      managerId: this.employeeForm.value.managerId,
      positionId: this.employeeForm.value.positionId,
      isActive: this.employeeForm.value.isActive
    };

    // Add Employee
    if (!this.employeeForm.value.id) {
      this._httpEmployees.add(emp).subscribe({
        next: res => {
          this.loadEmployees();
          this.closeModal?.nativeElement.click();
          this.resetForm();
        },
        error: err => {
          alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
        }
      })


    }
    // Update employee
    else {
      this._httpEmployees.update(emp).subscribe({
        next: res => {
          this.loadEmployees();
          this.closeModal?.nativeElement.click();
          this.resetForm();
        },
        error: err => {
          alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
        }
      })


    }

  }

  resetForm() {
    this.employeeForm.reset({
      isActive: false
    })
  }

  loadEmployeeForm(id: number) {
    // let employee = this.employees.find(x => x.id == id);
    this.loadSaveDialog(id);
    this._httpEmployees.getById(id).subscribe({
      next: (employee: any) => {
        if (employee) {
          this.employeeForm.patchValue({
            id: employee.id,
            firstName: employee.firstName,
            lastName: employee.lastName,
            email: employee.email,
            birthDate: this._datePipe.transform(employee.birthDate, 'yyyy-MM-dd'), // yyyy-MM-dd
            salary: employee.salary,
            isActive: employee.isActive,
            startDate: this._datePipe.transform(employee.startDate, 'yyyy-MM-dd'),
            endDate: this._datePipe.transform(employee.endDate, 'yyyy-MM-dd'),
            positionId: employee.positionId,
            departmentId: employee.departmentId,
            managerId: employee.managerId,
            phoneNumber: employee.phoneNumber
          });
        }
      },
      error: err => {
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })


  }

  removeEmployee() {
    //this.employees = this.employees.filter(x => x.id != id);

    if (this.employeeIdToBeDeleted) {

      this._httpEmployees.delete(this.employeeIdToBeDeleted).subscribe({
        next: res => {
          this.loadEmployees();
        },
        error: err => {
          alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
        }
      })
    }

  }

  changePage(pageNumber: number) {
    this.paginationConfig.currentPage = pageNumber;
  }

  showConfirmDialog(empId: number) {
    this.employeeIdToBeDeleted = empId;
    this.showConfirmationDialog = true;

    // setTimeout(
    //   () => {
    //     debugger;
    //     this.deleteDialogTitle = "Changed After 5 Seconds";
    //     this._cdr.detectChanges();
    //   }, 10000
    // )

    

  }

  confirmEmployeeDelete(confirm: boolean) {

    if (confirm) {
      this.removeEmployee();
    }

    this.employeeIdToBeDeleted = null;
    this.showConfirmationDialog = false;
  }

  checkRole(){
    let role = localStorage.getItem('role');

    if(role?.toUpperCase() != 'ADMIN' && role?.toUpperCase() != 'HR'){
      this.actionButtonDisabled = true;
      this._cdr.detectChanges();
    }
  }
}

