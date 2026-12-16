import { useT } from '../../hooks/useHa';
import { CheckField } from './fields';
import { INTERCOM_HIDE, intercomHidden, type IntercomHidden } from '../../lib/intercom';
import type { TranslationKey } from '../../lib/i18n';

const LABELS: Record<IntercomHidden, TranslationKey> = {
  f1: 'intercom_hide_f1',
  call_guard: 'intercom_hide_call_guard',
  wifi: 'intercom_hide_wifi',
  connection: 'intercom_hide_connection',
};

/** What an intercom's details leave out, one tick each: stored as the list of what is hidden. */
const IntercomHideFields: React.FC<{ value: unknown; onChange: (hide: IntercomHidden[]) => void }> = ({ value, onChange }) => {
  const t = useT();
  const hidden = intercomHidden(value);
  return (
    <>
      {INTERCOM_HIDE.map(item => (
        <CheckField
          key={item}
          label={t(LABELS[item])}
          value={hidden.includes(item)}
          onChange={hide => onChange(INTERCOM_HIDE.filter(other => (other === item ? hide : hidden.includes(other))))}
        />
      ))}
    </>
  );
};

export default IntercomHideFields;
