// src/pages/SettingsPage.tsx
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
  useIonAlert,
} from '@ionic/react';
import { chevronForwardOutline, logOutOutline } from 'ionicons/icons';
import './Settings.css';
import { useHistory } from 'react-router-dom';
import { RookConfig } from 'capacitor-rook-sdk';

const Settings: React.FC = () => {
  const [presentAlert] = useIonAlert();
  const navigate = useHistory();

  const handleNavigateSources = () => {
    navigate.push('/datasourcespage');
  };

   const handleLogout = async () => {
    presentAlert({
      header: 'Log out?',
      message: 'You will need to sign in again.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Log out',
          role: 'destructive',
          handler: async () => {
            try {
              const resultLogout = await RookConfig.deleteUserFromRook();
              if (resultLogout.result) {
                navigate.replace('/user');
              }
            } catch (error) {}
            console.log('Logged out');
          },
        },
      ],
    });
  };

  return (
    <IonPage>
      <IonHeader translucent>
        <IonToolbar>
          <IonTitle>Settings</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonList lines="full" className="settings-list">
          {/* Manage Connections row */}
          <IonItem button detail={false} routerLink="/settings/connections">
            <IonLabel>Manage Connections</IonLabel>
            {/* Right chevron, like in the mock */}
            <IonIcon slot="end" icon={chevronForwardOutline} />
          </IonItem>

          {/* Log out row */}
          <IonItem button className="logout-row" onClick={handleLogout}>
            <IonLabel color="danger">Log out</IonLabel>
            <IonIcon slot="end" icon={logOutOutline} color="danger" />
          </IonItem>
        </IonList>
      </IonContent>
    </IonPage>
  );
}

export default Settings;