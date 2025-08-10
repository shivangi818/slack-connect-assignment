import React from 'react';

export default function ChannelSelector({ channels }: { channels: any[] }) {
  return (
    <select>
      {channels.map((c:any) => (
        <option key={c.id} value={c.id}>{c.name}</option>
      ))}
    </select>
  );
}
