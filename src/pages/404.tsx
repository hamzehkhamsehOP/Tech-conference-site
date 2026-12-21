import { ArrowRightIcon } from "@/components/icons";
import { PageHead } from "@/components/PageHead";
import { outlineButton } from "@/lib/ui";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <>
      <PageHead title="Page not found" />
      <div className="mx-auto flex max-w-[1440px] flex-col items-center px-5 py-24 text-center sm:px-10">
        <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-lime">
          {"// ERROR_404"}
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold lowercase tracking-tight sm:text-7xl">
          page not found
          <span aria-hidden="true" className="animate-blink text-lime">
            _
          </span>
        </h1>
        <p className="mt-5 max-w-md font-mono text-xs uppercase leading-relaxed tracking-wider text-mute">
          This URL doesn’t match any page. Head back to the schedule or check your saved sessions.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className={outlineButton}>
            Back to home <ArrowRightIcon />
          </Link>
          <Link href="/my-schedule" className={outlineButton}>
            My schedule
          </Link>
        </div>
      </div>
    </>
  );
}
