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
  IonButtons,
  IonBackButton,
  IonIcon,
} from '@ionic/react';
import './Home.css';
import { RookConfig } from 'capacitor-rook-sdk';
import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { footstepsOutline, flameOutline, moonOutline } from 'ionicons/icons';
import './Home.css';

const Home: React.FC = () => {

  const history = useHistory();

  useEffect(() => {
    RookConfig.getUserId()
    .then((idResult) => {
      setuserId(idResult.userId);
    })
  }, []);

  const goToPremissionsView = () => {
    history.push('/permissions');
  };

  const goToSummariesView = async () => {
    try {
      const result = await RookConfig.getUserId();
      console.log('result user id', result.userId);
      if (result.userId.length > 0) {
        history.push('/summary');
      }
    } catch (error) {
      setMessage('no user id set');
      setTitle('Empty User');
      setIsOpen(true);
      console.log('error', error);
    }
  };

  const goToEventsView = async () => {
    try {
      const result = await RookConfig.getUserId();
      console.log('result user id', result.userId);
      if (result.userId.length > 0) {
        history.push('/events');
      }
    } catch (error) {
      setMessage('fisrt add a user');
      setTitle('Empty User');
      setIsOpen(true);
      console.log('error', error);
    }
  };

  const goToDataSourcesView = async () => {
    try {
      const result = await RookConfig.getUserId();
      console.log('result user id', result.userId);
      if (result.userId.length > 0) {
        history.push('/datasourcespage');
      }
    } catch (error) {
      setMessage('fisrt add a user');
      setTitle('Empty User');
      setIsOpen(true);
      console.log('error', error);
    }
  };

  const goToBackgroundsView = async () => {
    try {
      const result = await RookConfig.getUserId();
      history.push('/background');
    } catch (error) {
      setMessage('fisrt add a user');
      setTitle('Empty User');
      setIsOpen(true);
      console.log('error', error);
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState(String);
  const [message, setMessage] = useState(String);
  const [userId, setuserId] = useState(String);

  const handleGetUserId = async (): Promise<void> => {
    try {
      console.log('searching . . .');
      const result = await RookConfig.getUserId();
      console.log('user id', result.userId);
      setMessage(result.userId);
    } catch (error) {
      setMessage('no user id set');
      console.log('error', error);
    }
    setTitle('User id stored');
    setIsOpen(true);
  };

  const handleClearUserId = async (): Promise<void> => {
    try {
      const result = await RookConfig.clearUserId();
      setMessage('user id deleted');
      history.goBack();
    } catch (error) {
      setMessage('error');
      console.log('error', error);
    }
    setTitle('User Id clear');
    setIsOpen(true);
  };

  return (
    <IonPage>
      <IonHeader>
       <IonToolbar>
       </IonToolbar>
     </IonHeader>
      <IonContent fullscreen className="home">
        <div className="container">
        <h1 className="title">How your journey goes…</h1>
          <p className="subtitle">Move, rest, recharge and Repeat every day.</p>

          <div className="cards">
            <div className="row">
              <MetricCard icon={footstepsOutline} value="-" />
              <MetricCard icon={flameOutline} value="-" />
            </div>
            <div className="row center">
              <MetricCard icon={moonOutline} value="- hrs" moon />
            </div>
          </div>
          </div>
      </IonContent>
    </IonPage>
  );
};

type MetricCardProps = {
  icon: string;
  value: string;
  moon?: boolean;
};

function MetricCard({ icon, value, moon }: MetricCardProps) {
  return (
    <div className="metric-card">
      <div className="icon-wrap">
        <IonIcon icon={icon} className="icon" />
        {moon && <span className="zzz">z</span>}
      </div>
      <div className="value">{value}</div>
    </div>
  );
}

export default Home;
