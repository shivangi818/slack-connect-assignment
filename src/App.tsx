import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ChannelSelector from './components/ChannelSelector';
import MessageForm from './components/MessageForm';
import ScheduledList from './components/ScheduledList';

function App() {
  const [channels, setChannels] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    axios.get('/api/channels').then(res => {
      if (res.data.success) {
        setChannels(res.data.channels);
        setConnected(true);
      }
    }).catch(() => setConnected(false));
  }, []);

  const connectToSlack = () => {
    window.location.href = '/api/oauth/start';
  };

  return (
    <div style={{padding: 20}}>
      <h1>Slack Connect</h1>
      {!connected && <button onClick={connectToSlack}>Connect to Slack</button>}
      {connected && (
        <>
          <ChannelSelector channels={channels} />
          <MessageForm />
          <ScheduledList />
        </>
      )}
    </div>
  );
}

export default App;
