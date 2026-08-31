import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButton } from '@angular/material/button';

@Component({
  imports: [MatDialogModule, MatButton],
  selector: 'app-dialog',
  styleUrl: './dialog.scss',
  templateUrl: './dialog.html',
})
export class Dialog {
  data = inject(MAT_DIALOG_DATA);
  dialogRef = inject(MatDialogRef<Dialog>);

  constructor() {
    console.log(this.data)
  }

  closeDialog() {
    this.dialogRef.close({ jesuis: "ferme" });
  }
}
