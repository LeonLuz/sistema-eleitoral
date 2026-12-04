import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  PreloadAllModules,
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
} from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  addOutline,
  alertCircleOutline,
  calendarOutline,
  checkboxOutline,
  checkmarkCircleOutline,
  checkmarkDoneCircleOutline,
  closeOutline,
  cloudOfflineOutline,
  flagOutline,
  gitCompareOutline,
  homeOutline,
  informationCircleOutline,
  lockClosedOutline,
  lockOpenOutline,
  logOutOutline,
  peopleOutline,
  personAddOutline,
  personOutline,
  refreshOutline,
  ribbonOutline,
  serverOutline,
  shieldCheckmarkOutline,
  statsChartOutline,
  trashOutline,
  trophyOutline,
} from 'ionicons/icons';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { authInterceptor } from './app/core/interceptors/auth.interceptor';
import { ngrokInterceptor } from './app/core/interceptors/ngrok.interceptor';

addIcons({
  'add-outline': addOutline,
  'alert-circle-outline': alertCircleOutline,
  'calendar-outline': calendarOutline,
  'checkbox-outline': checkboxOutline,
  'checkmark-circle-outline': checkmarkCircleOutline,
  'checkmark-done-circle-outline': checkmarkDoneCircleOutline,
  'close-outline': closeOutline,
  'cloud-offline-outline': cloudOfflineOutline,
  'flag-outline': flagOutline,
  'git-compare-outline': gitCompareOutline,
  'home-outline': homeOutline,
  'information-circle-outline': informationCircleOutline,
  'lock-closed-outline': lockClosedOutline,
  'lock-open-outline': lockOpenOutline,
  'log-out-outline': logOutOutline,
  'people-outline': peopleOutline,
  'person-add-outline': personAddOutline,
  'person-outline': personOutline,
  'refresh-outline': refreshOutline,
  'ribbon-outline': ribbonOutline,
  'server-outline': serverOutline,
  'shield-checkmark-outline': shieldCheckmarkOutline,
  'stats-chart-outline': statsChartOutline,
  'trash-outline': trashOutline,
  'trophy-outline': trophyOutline,
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor, ngrokInterceptor])),
  ],
});
