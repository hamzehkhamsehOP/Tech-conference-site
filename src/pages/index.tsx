import { HomeView } from "@/components/home/HomeView";
import { PageHead } from "@/components/PageHead";
import { conference } from "@/data/conference";
import { getConferenceDays, getSessions } from "@/services/scheduleService";
import { getSpeakers, SPEAKERS_PAGE_SIZE } from "@/services/speakerService";
import { getTracks } from "@/services/trackService";
import type { ConferenceDay, SessionWithSpeaker, SpeakerPage, Track } from "@/types";
import type { GetStaticProps, InferGetStaticPropsType } from "next";

interface HomeProps {
  initialSpeakers: SpeakerPage;
  sessions: SessionWithSpeaker[];
  featured: SessionWithSpeaker;
  days: ConferenceDay[];
  tracks: Track[];
}

export const getStaticProps = (async () => {
  const [initialSpeakers, sessions, days, tracks] = await Promise.all([
    getSpeakers({ limit: SPEAKERS_PAGE_SIZE }),
    getSessions(),
    getConferenceDays(),
    getTracks(),
  ]);

  const featured = sessions.find((session) => session.id === conference.featuredSessionId);
  if (!featured) return { notFound: true };

  return { props: { initialSpeakers, sessions, featured, days, tracks } };
}) satisfies GetStaticProps<HomeProps>;

export default function HomePage(props: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <PageHead />
      <HomeView {...props} />
    </>
  );
}
