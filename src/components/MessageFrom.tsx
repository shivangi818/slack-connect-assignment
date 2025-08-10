import React, { useState } from 'react';
import axios from 'axios';
import dayjs from 'dayjs';

export default function MessageForm() {
  const [channel, setChannel] = useState('');
  const [text, setText] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  const sendNow = () => {
    axios.post('/api/send-message', { channel, text }).then(() => {
      alert('Message sent!');
    });
  };

  const schedule = () => {
    const post_at = Math.floor(new Date(scheduleTime).getTime() / 1000);
    axios.post('/api/schedule-message', { channel, text, post_at }).then(() => {
      alert('Message scheduled!');
    });
  };

  return (
    <div>
      <input placeholder="Channel ID" value={channel} onChange={e => setChannel(e.target.value)} />
      <textarea placeholder="Message" value={text} onChange={e => setText(e.target.value)} />
      <button onClick={sendNow}>Send Now</button>
      <input type="datetime-local" onChange={e => setScheduleTime(e.target.value)} />
      <button onClick={schedule}>Schedule Message</button>
    </div>
  );
}
