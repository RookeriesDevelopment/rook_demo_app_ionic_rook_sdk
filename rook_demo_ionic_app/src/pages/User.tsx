import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonButton,
  IonList,
  IonItem,
  IonAlert,
  IonInput,
  AlertButton,
} from '@ionic/react';
import { BoolResult, RookConfig } from 'capacitor-rook-sdk';
import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import './User.css';
import { credentials } from '../Config/credentials';

const User: React.FC = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUserIdAdded, setIsUserAdded] = useState(false);
  const [title, setTitle] = useState(String);
  const [message, setMessage] = useState(String);
  const [userIdToUpdate, setuserIdToUpdate] = useState(String);
  const [bundleId, setBundleId] = useState(String);
  const [packageName, setPackageName] = useState(String);
  const navigate = useHistory();

  useEffect(() => {
    setIsLoading(true);
    RookConfig.getUserId().then ((userResult) => {
      if (userResult.userId.length > 0) {
        navigate.push('/home');
      }
      setIsLoading(false);
    })
    .catch((e: any) => {
      setIsLoading(false);
      console.log('error get user id', e);
    });
  }, []);

  const handleStart = async (): Promise<void> => {
    try {
      setIsLoading(true);
      console.log('config', ` bundle id ${bundleId} package name ${packageName}`);
      const initResult: BoolResult = await RookConfig.initRook({
        environment: 'sandbox',
        clientUUID: credentials.uuid,
        secret: credentials.secret,
        bundleId: bundleId,
        packageName: packageName,
        enableBackgroundSync: false,
        enableEventsBackgroundSync: false
      });
      console.log('updating . . .');
      const result = await RookConfig.updateUserId({ userId: userIdToUpdate });
      console.log('updated', result);
      setMessage('User id added');
      setIsUserAdded(true);
      setIsLoading(false);
    } catch (error) {
      setMessage('User id error');
      console.log('error', error);
      setIsLoading(false);
    }
    setTitle('User id updated');
    setIsOpen(true);
  };

  const handleGetAlertAction = (): [AlertButton] => {
    if (isUserIdAdded) {
      return [{
        text: 'Ok',
        role: 'confirm',
        handler: () => {
          setIsOpen(false);
          navigate.push('/home');
        }
      }];
    } else {
      return [{
        text: 'Ok',
        role: 'confirm',
        handler: () => {
          setIsOpen(false);
          console.log('ok tapped');
        }
      }];
    }
  };

  const handleEvent = (ev: Event) => {
    const value: string = (ev.target as HTMLInputElement).value;
    setuserIdToUpdate(value);
  };

  const handleBundleIdUpdate = (ev: Event) => {
    const value: string = (ev.target as HTMLInputElement).value;
    setBundleId(value);
  };

  const handlePackageNameUpdate = (ev: Event) => {
    const value: string = (ev.target as HTMLInputElement).value;
    setPackageName(value);
  };

  return (
  <IonPage>

    <IonContent fullscreen className="onboarding-container">
       {/* Background hero section */}
      <div className="hero-image" />

      {/* Bottom overlay card */}
      <div className="bottom-card">
        <h2>Get Started</h2>

        <IonInput
          type="text"
          placeholder="Enter your bundle Id (iOS)"
          onIonInput={event => handleBundleIdUpdate(event)}
        />

        <IonInput
          type="text"
          placeholder="Enter your package name (android)"
          onIonInput={event => handlePackageNameUpdate(event)}
        />

        <IonInput
          type="text"
          placeholder="Enter your user id"
          onIonInput={event => handleEvent(event)}
        />

        <IonButton onClick={handleStart} disabled={isLoading} expand="block" className="next-button">
          Next →
        </IonButton>
      </div>
      { isLoading && (
        <IonItem>
          <IonTitle>Loading ...</IonTitle>
        </IonItem>
      )}
      <IonAlert
        isOpen={isOpen}
        header={title}
        message={message}
        buttons={handleGetAlertAction()}
        onDidDismiss={() => setIsOpen(false)}
        ></IonAlert>
    </IonContent>
  </IonPage>);
};

export default User;
