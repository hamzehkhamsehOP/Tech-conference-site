import type { ConferenceDay, SessionWithSpeaker, Speaker } from "@/types";
import { Modal } from "@devhorizon/ui";
import { SessionDetails } from "./SessionDetails";
import { SpeakerDetails } from "./SpeakerDetails";

export type ModalState =
  | { kind: "speaker"; speaker: Speaker }
  | { kind: "session"; session: SessionWithSpeaker }
  | null;

interface ConferenceModalProps {
  state: ModalState;
  onChange: (state: ModalState) => void;
  sessions: SessionWithSpeaker[];
  days: ConferenceDay[];
}

const TITLE_ID = "conference-modal-title";

export function ConferenceModal({ state, onChange, sessions, days }: ConferenceModalProps) {
  const contentKey =
    state?.kind === "speaker" ? state.speaker.id : state?.kind === "session" ? state.session.id : "";

  return (
    <Modal
      open={state !== null}
      onClose={() => onChange(null)}
      labelledBy={TITLE_ID}
      contentKey={contentKey}
    >
      {state?.kind === "speaker" && (
        <SpeakerDetails
          titleId={TITLE_ID}
          speaker={state.speaker}
          sessions={sessions.filter((session) => session.speakerId === state.speaker.id)}
          days={days}
          onSelectSession={(session) => onChange({ kind: "session", session })}
        />
      )}
      {state?.kind === "session" && (
        <SessionDetails
          titleId={TITLE_ID}
          session={state.session}
          days={days}
          onSelectSpeaker={(speaker) => onChange({ kind: "speaker", speaker })}
        />
      )}
    </Modal>
  );
}
