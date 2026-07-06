import React, { useState } from 'react';
import { Button, Header, Segment } from 'semantic-ui-react';

interface Props {
  onApply: (timestamp: number) => Promise<void>;
}

const DebugRegistrationTime: React.FC<Props> = ({ onApply }) => {
  const [dateValue, setDateValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleApply = async () => {
    if (!dateValue) return;
    setLoading(true);
    const t = Math.floor(new Date(dateValue).getTime() / 1000);
    await onApply(t);
    setDateValue('');
    setLoading(false);
  };

  return (
    <Segment color="red" size="mini" style={{ marginBottom: '1em' }}>
      <Header as="h5" color="red">DEBUG: registrationTime を変更</Header>
      <input
        type="date"
        value={dateValue}
        onChange={(e) => setDateValue(e.target.value)}
        style={{ marginRight: '8px' }}
      />
      <Button
        size="mini"
        color="red"
        content="適用"
        loading={loading}
        disabled={!dateValue || loading}
        onClick={handleApply}
      />
    </Segment>
  );
};

export default DebugRegistrationTime;
