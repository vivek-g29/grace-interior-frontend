import { useState } from 'react';
import { Snowflake } from 'lucide-react';

/** Grace Interior logo from /logo.png; shows the old snowflake if the file is missing. */
export default function Logo() {
  const [failed, setFailed] = useState(false);
  return (
    <span className="logo">
      {failed ? <Snowflake /> : <img src="/logo.png" alt="" onError={() => setFailed(true)} />}
    </span>
  );
}