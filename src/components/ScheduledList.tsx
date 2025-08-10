import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function ScheduledList() {
  const [scheduled, setScheduled] = useState([]);

  useEffect(() => {
    axios.get('/api/list-scheduled').then(res => {
      if (res.data.success) setScheduled(res.data.scheduled);
    });
  }, []);

  const cancel = (id: string, channel: string) => {
    axios.delete(`/api/delete-scheduled/${id}?channel=${channel}`).then(() => {
      alert('Cancelled');
    });
  };

  return (
    <div>
      <h3>Scheduled Messages</h3>
      <ul>
        {scheduled.map((m:any) => (
          <li key={m.id}>
            {m.text} (at {m.post_at})
            <button onClick={() => cancel(m.id, m.channel)}>Cancel</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
