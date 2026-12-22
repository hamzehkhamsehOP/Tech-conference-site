import { MyScheduleView } from "@/components/my-schedule/MyScheduleView";
import { PageHead } from "@/components/PageHead";
import { getConferenceDays, getSessions } from "@/services/scheduleService";
import type { ConferenceDay, SessionWithSpeaker } from "@/types";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";

interface MyScheduleProps {
  sessions: SessionWithSpeaker[];
  days: ConferenceDay[];
}

export const getServerSideProps = (async () => {
  const [sessions, days] = await Promise.all([getSessions(), getConferenceDays()]);
  return { props: { sessions, days } };
}) satisfies GetServerSideProps<MyScheduleProps>;

export default function MySchedulePage({
  sessions,
  days,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  return (
    <>
      <PageHead title="My Schedule" description="The sessions you saved for the conference." />
      <MyScheduleView sessions={sessions} days={days} />
    </>
  );
}
