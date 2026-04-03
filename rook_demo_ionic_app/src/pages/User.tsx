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
import { RookConfig } from 'capacitor-rook-sdk';
import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import './User.css';

const User: React.FC = () => {

  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isUserIdAdded, setIsUserAdded] = useState(false);
  const [title, setTitle] = useState(String);
  const [message, setMessage] = useState(String);
  const [userIdToUpdate, setuserIdToUpdate] = useState(String);
  const navigate = useHistory();

  useEffect(() => {
    setIsLoading(true);
    RookConfig.initRook({
      environment: 'sandbox',
      clientUUID: '000000ca-e4fe-47af-8ff6-187bca92f3f9',
      password: '0RJYdBVuwyhZG5bhw9MNDZhiye4CsPHa1ZXi',
      enableBackgroundSync: false,
      enableEventsBackgroundSync: false
    })
      .then(() => {
        console.log('Initialized')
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
      })
      .catch((e: any) => {
        setIsLoading(false);
        console.log('error init rook sdk', e)
      }
    );
  }, []);

  const handleUpdateUserId = async (): Promise<void> => {
    try {
      console.log('updating . . .');
      const result = await RookConfig.updateUserId({ userId: userIdToUpdate });
      console.log('updated', result);
      setMessage('User id added');
      setIsUserAdded(true);
    } catch (error) {
      setMessage('User id error');
      console.log('error', error);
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

  return (
  <IonPage>

    <IonContent fullscreen className="onboarding-container">
       {/* Background hero section */}
      <div className="hero-image" />

      {/* Bottom overlay card */}
      <div className="bottom-card">
        <h2>Get Started</h2>

        <IonInput
          type="tel"
          placeholder="Enter your phone number"
          className="phone-input"
          onIonInput={event => handleEvent(event)}
        />

        <IonButton onClick={handleUpdateUserId} disabled={isLoading} expand="block" className="next-button">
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
