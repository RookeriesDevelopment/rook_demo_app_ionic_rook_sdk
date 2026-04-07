import {
  IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel,
} from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import { homeOutline, settingsOutline } from 'ionicons/icons';
import HomePage from '../pages/Home';
import SettingsPage from '../pages/Settings';
import React from 'react';
import { IonReactRouter } from '@ionic/react-router';
import DataSourcesPage from '../pages/DataSources';

const Tabs: React.FC = () => {
  return (
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Redirect exact path="/" to="/home" />
          <Route path="/home" component={HomePage} exact />
          <Route path="/settings" component={SettingsPage} exact />
          <Route path="/settings/connections" component={DataSourcesPage} exact />
        </IonRouterOutlet>

        <IonTabBar slot="bottom">

          <IonTabButton tab="home" href="/home">
            <IonIcon icon={homeOutline} />
            <IonLabel>Listen now</IonLabel>
          </IonTabButton>

          <IonTabButton tab="settings" href="/settings">
            <IonIcon icon={settingsOutline} />
            <IonLabel>Settings</IonLabel>
          </IonTabButton>
          
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  );
}

export default Tabs;