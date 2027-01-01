"use client";

import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button-link";
import type { Ui } from "@/lib/content/schemas";
import { formBase, formOrigin } from "@/lib/third-party";

interface FeedbackFormProps {
  /** Id of the Tally form */
  form: string;
  labels: Ui["feedback"];
}

const isSubmission = (data: unknown) => {
  try {
    return typeof data === "string" && JSON.parse(data)?.event === "Tally.FormSubmitted";
  } catch {
    return false;
  }
};

/**
 * The form of Tally, in a frame. Nothing is requested from Tally before the visitor opens it.
 * The panel is dark in both themes, because the form has only one colour scheme.
 */
export function FeedbackForm({ form, labels }: FeedbackFormProps) {
  const [step, setStep] = useState<"closed" | "open" | "sent">("closed");
  const frame = useRef<HTMLIFrameElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step === "open") frame.current?.focus();
    if (step === "sent") confirmation.current?.focus();
    if (step !== "open") return;
    const listen = ({ origin, source, data }: MessageEvent) => {
      // The message also holds the answers. They are not read or kept here.
      if (origin === formOrigin && source === frame.current?.contentWindow && isSubmission(data)) setStep("sent");
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, [step]);

  if (step === "sent") {
    return (
      <div className="border-y border-line py-10">
        <h3 ref={confirmation} tabIndex={-1} className="font-serif text-title outline-none">
          {labels.sent}
        </h3>
        <p className="mt-3 max-w-[42rem] text-lg leading-relaxed text-muted">{labels.sentText}</p>
      </div>
    );
  }
  if (step === "open") {
    return (
      <div className="max-w-[48rem] overflow-hidden rounded-sm border border-line bg-[#191c22] p-4 sm:p-8">
        <iframe
          ref={frame}
          title={labels.title}
          src={`${formBase}${form}?alignLeft=1&hideTitle=1&transparentBackground=1`}
          sandbox="allow-forms allow-popups allow-same-origin allow-scripts"
          referrerPolicy="strict-origin"
          // Without the same scheme as the form, browsers paint a white box behind it in dark mode.
          className="scheme-light block h-[86rem] w-full sm:h-[73rem]"
        />
      </div>
    );
  }
  return (
    <div className="border-y border-line py-10">
      <p className="max-w-[42rem] text-lg leading-relaxed">{labels.beforeOpening}</p>
      <button type="button" onClick={() => setStep("open")} className={`mt-6 cursor-pointer ${buttonClass("primary")}`}>
        {labels.open}
      </button>
    </div>
  );
}
