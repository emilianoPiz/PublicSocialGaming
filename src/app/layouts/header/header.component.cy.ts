import { mount } from 'cypress/angular';
import { HeaderComponent } from './header.component';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ThemeService } from '../../services/theme.service';
import { UserService } from '../../services/user.service';
import { SinonStub, stub } from 'sinon';

class MockUserService {
  logout = cy.stub().as('logout');
}

class MockThemeService {
  getTheme: SinonStub = stub().returns('light');
  setTheme: SinonStub = stub();
  switchTheme: SinonStub = stub();
}

describe('HeaderComponent', () => {
  it('should mount', () => {
    mount(HeaderComponent, {
      imports: [
        CommonModule,
        RouterTestingModule,
        NoopAnimationsModule,
        MatMenuModule,
        MatSidenavModule,
        MatIconModule,
        MatButtonModule,
      ],
      providers: [
        { provide: UserService, useClass: MockUserService },
        { provide: ThemeService, useClass: MockThemeService },
      ],
    });
  });
});
