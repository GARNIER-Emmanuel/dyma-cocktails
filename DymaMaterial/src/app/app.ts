import { Component, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatTooltip } from '@angular/material/tooltip';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { Dialog } from './dialog/dialog';
import { MatDialog } from '@angular/material/dialog';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
@Component({
  selector: 'app-root',
  imports: [MatSlideToggle, MatDivider, MatButton, MatTooltip, MatMenu, MatMenuItem, MatMenuTrigger, MatSidenavModule, MatSnackBarModule],
  styles: `:host {display: flex; flex-direction: column; flex: 1; mat-drawer {width: 200px;}}`,
  template: `
  <mat-drawer-container style="flex: 1;">
    <mat-drawer
      //start par defaut
      position="start"
      style="background-color: gray"
      mode="side"
      [opened]="sideNavOpen()" >Drawer content
    </mat-drawer>
    <mat-drawer-content style="display: flex; flex-direction:column; gap:24px; padding:24px;">
      <div>
        <mat-slide-toggle (click)="sideNavOpen.set(!sideNavOpen())">Toggle me!</mat-slide-toggle>
      </div>
      <mat-divider/>
      <div>
        <button mat-button matTooltip="Un bouton avec ToolTip" (click)="openPopUp()"> Dialog </button>
        <button mat-raised-button (click)="showSnack()"> Bouton avec Snack Bar </button>
        <button mat-flat-button> Bouton </button>
        <button mat-stroked-button> Bouton </button>
        <a mat-button> Link </a>
      </div>
      <mat-divider/>
      <div>
        <button matButton [matMenuTriggerFor]="menu">Menu</button>
        <mat-menu #menu="matMenu">
          <button mat-menu-item>Item 1</button>
          <button mat-menu-item>Item 2</button>
        </mat-menu>
      </div>
    </mat-drawer-content>
  </mat-drawer-container>


  `,
})
export class App {
  readonly dialog = inject(MatDialog);
  readonly snackService = inject(MatSnackBar)
  sideNavOpen = signal(false);

  openPopUp() {
    const dialogRef = this.dialog.open(Dialog, {
      data: {
        title: "Titre du Dialog",
      }
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(result);
    }
    )
  }

  showSnack() {
    const snackRef = this.snackService.open('salut', 'do something', { duration: 1000 });
    snackRef.onAction().subscribe(() => {
      console.log('Smack cliqué')
    })
  }

}

