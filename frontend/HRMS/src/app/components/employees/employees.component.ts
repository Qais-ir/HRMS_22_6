import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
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
@Component({
  selector: 'app-employees',
  imports: [CommonModule, ReactiveFormsModule, NgxPaginationModule, ConfirmationDialogComponent],
  providers: [DatePipe],
  templateUrl: './employees.component.html',
  styleUrl: './employees.component.css',
})
export class EmployeesComponent implements OnInit {

  constructor(
    private _datePipe : DatePipe,
    private _httpEmployees : HttpEmployeesService,
    private _httpDepartments : HttpDepartmentsService,
    private _httpLookups : HttpLookupsService
  ){

  }

  ngOnInit(): void {
    this.loadEmployees();
  }

  // documnet.getElementById("closeModal")
  @ViewChild ('closeModal') closeModal : ElementRef | undefined;

  paginationConfig = {itemsPerPage: 5, currentPage: 1};

  showConfirmationDialog : boolean = false;
  employeeIdToBeDeleted: number | null = null;

  deleteDialogTitle : string = "Employee Delete Confirmation";
  deleteDialogBody : string = "Are you sure you want to delete this employee?";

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


  departments : List[] = [];

  positions : List[] = [];

  managers : List[] = [];

  loadSaveDialog(){
    this.resetForm();
    this.loadManagersList();
    this.loadDepartmentsList();
    this.loadPositionsList();
  }

  loadManagersList(empId?: number){
    this.managers = [
      {id : null, name: "Select Manager"}
    ];

    this._httpEmployees.getManagers(empId).subscribe({
      next: (res : any) => {
        if(res?.length > 0){
          const items = res.map((x: any) => ({ id: x.id, name: x.name }));
          this.managers = [{ id: null, name: "Select Manager" }, ...items];
        }
      },
      error: err => {
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })
  }

  loadDepartmentsList(){
    this.departments = [
      {id : null, name: "Select Department"}
    ];

    this._httpDepartments.getDepartmentsList().subscribe({
      next: (res : any) => {
        if(res?.length > 0){
          const items = res.map((x: any) => ({ id: x.id, name: x.name }));
          this.departments = [{ id: null, name: "Select Department" }, ...items];
        }
      },
      error: err => {
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })
  }

  loadPositionsList(){
    this.positions = [
      {id : null, name: "Select Poistion"}
    ];

    this._httpLookups.getByMajorCode(LookupMajorCodes.EmployeePositions).subscribe({
      next: (res : any) => {
        if(res?.length > 0){
          const items = res.map((x: any) => ({ id: x.id, name: x.name }));
          this.positions = [{ id: null, name: "Select Poistion" }, ...items];
        }
      },
      error: err => {
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      }
    })
  }

  loadEmployees(){
    this._httpEmployees.getByCriteria().subscribe({
      next: (res : any) => {
        if(res?.length > 0){
          this.employees = res.map((x : any) => {
            let employee : Employee = {
              id: x.id,
              firstName : x.firstName,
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
            };
            return employee;
          });
        } else {
          this.employees = [];
        }
      },
      error: err => { // Failed
        alert(err.error?.message ?? err.error ?? err.message ?? "Unexpected Http Error");
      } 
    })
  }
  

  saveEmployee(){

    // Add Employee
    if(!this.employeeForm.value.id){
        let emp : Employee = {
          id: (this.employees[this.employees.length - 1]?.id ?? 0) + 1,
          firstName: this.employeeForm.value.firstName,
          lastName: this.employeeForm.value.lastName,
          email: this.employeeForm.value.email,
          birthDate: this.employeeForm.value.birthDate,
          salary: this.employeeForm.value.salary,
          phoneNumber: this.employeeForm.value.phoneNumber,
          startDate: this.employeeForm.value.startDate,
          endDate: this.employeeForm.value.endDate,
          departmentId: this.employeeForm.value.departmentId,
          departmentName: this.departments.find(x => x.id == this.employeeForm.value.departmentId)?.name,
          managerId: this.employeeForm.value.managerId,
          managerName: this.managers.find(x => x.id == this.employeeForm.value.managerId)?.name,
          positionId: this.employeeForm.value.positionId,
          positionName: this.positions.find(x => x.id == this.employeeForm.value.positionId)?.name,
          isActive: this.employeeForm.value.isActive
        };

        this.employees = [...this.employees, emp];

        this.closeModal?.nativeElement.click();
        this.resetForm();
    }
    // Update employee
    else{
      const currentId = this.employeeForm.value.id;
      this.employees = this.employees.map(emp => {
        if (emp.id === currentId) {
          return {
            ...emp,
            firstName: this.employeeForm.value.firstName,
            lastName: this.employeeForm.value.lastName,
            email: this.employeeForm.value.email,
            birthDate: this.employeeForm.value.birthDate,
            salary: this.employeeForm.value.salary,
            phoneNumber: this.employeeForm.value.phoneNumber,
            startDate: this.employeeForm.value.startDate,
            endDate: this.employeeForm.value.endDate,
            departmentId: this.employeeForm.value.departmentId,
            departmentName: this.departments.find(x => x.id == this.employeeForm.value.departmentId)?.name,
            managerId: this.employeeForm.value.managerId,
            managerName: this.managers.find(x => x.id == this.employeeForm.value.managerId)?.name,
            positionId: this.employeeForm.value.positionId,
            positionName: this.positions.find(x => x.id == this.employeeForm.value.positionId)?.name,
            isActive: this.employeeForm.value.isActive
          };
        }
        return emp;
      });

      this.closeModal?.nativeElement.click();
      this.resetForm();
    }

  }

  resetForm(){
    this.employeeForm.reset({
      isActive: false
    })
  }

  loadEmployeeForm(id: number){
    let employee = this.employees.find(x => x.id == id);

    if(employee){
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
      })
    }

  }

  removeEmployee(){
    if(this.employeeIdToBeDeleted){
      this.employees = this.employees.filter(x => x.id !== this.employeeIdToBeDeleted);
    }
  }
  
  changePage(pageNumber : number){
    this.paginationConfig.currentPage = pageNumber;
  }

  showConfirmDialog(empId:number){
    this.employeeIdToBeDeleted = empId;
    this.showConfirmationDialog = true;
  }

  confirmEmployeeDelete(confirm : boolean){
    
    if(confirm){
      this.removeEmployee();
    }

    this.employeeIdToBeDeleted = null;
    this.showConfirmationDialog = false;
  }
}

