import React, { useState } from 'react';
import { Button, Header, Segment } from 'semantic-ui-react';

interface Props {
  onReset: () => Promise<void>;
}

const DebugResetRecords: React.FC<Props> = ({ onReset }) => {
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleClick = async () => {
    if (!confirmed) {
      setConfirmed(true);
      return;
    }
    setLoading(true);
    setConfirmed(false);
    await onReset();
    setLoading(false);
  };

  return (
    <Segment color="red" size="mini" style={{ marginBottom: '1em' }}>
      <Header as="h5" color="red">DEBUG: コンテスト結果をクリア（登録日にリセット）</Header>
      <Button
        size="mini"
        color="red"
        content={confirmed ? '本当にリセットしますか？もう一度押して確認' : 'リセット'}
        loading={loading}
        disabled={loading}
        onClick={handleClick}
        onBlur={() => setConfirmed(false)}
      />
    </Segment>
  );
};

export default DebugResetRecords;
