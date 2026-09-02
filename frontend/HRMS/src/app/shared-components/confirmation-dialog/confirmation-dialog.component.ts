import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-confirmation-dialog',
  imports: [],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.css',
})
export class ConfirmationDialogComponent {

  @Input() title : string = "";
  @Input() body : string = "";

  @Output() confirm = new EventEmitter<boolean>();

  ngOnChanges(changes : any){
    //debugger;
  }

  confirmDelete(confirm : boolean){
    this.confirm.emit(confirm);
  }
}
