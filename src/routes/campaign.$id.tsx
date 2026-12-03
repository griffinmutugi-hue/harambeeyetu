import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ProgressBar";
import { useAuth } from "@/hooks/useAuth";
import { categoryLabel, formatKES, type CampaignDetail as CampaignDetailData, type Category } from "@/lib/campaigns";
import {
  getCampaignDetail,
  getDonationStatus,
  postCampaignUpdate,
  startDonation,
} from "@/lib/campaigns.functions";
import { Check, MessageCircle, Share2, X } from "lucide-react";

const detailQuery = (id: string) =>
  queryOptions({
    queryKey: ["campaign", id],
    queryFn: () => getCampaignDetail({ data: { id } }),
    staleTime: 1000 * 60 * 5,
  });

export const Route = createFileRoute("/campaign/$id")({
  head: ({ loaderData }) => {
    const c = (loaderData ?? null) as CampaignDetailData | null;
    const title = c ? `${c.title} — Harambee` : "Campaign — Harambee";
    const description = c
      ? `${formatKES(c.raised)} raised of ${formatKES(c.goal)} — read the story and support this harambee with M-Pesa.`
      : "Read the story, see the progress and support this harambee with M-Pesa.";
    const image = c?.image
      ? `https://harambeeyetu.lovable.app/api/public/campaign-image/${c.id}`
      : null;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...(image
          ? [
              { property: "og:image", content: image },
              { property: "og:image:secure_url", content: image },
              { property: "og:image:type", content: "image/jpeg" },
              { property: "og:image:width", content: "1024" },
              { property: "og:image:height", content: "768" },
              { property: "og:image:alt", content: c?.title ?? "Harambee campaign" },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
    };
  },
  loader: ({ context, params }) => context.queryClient.ensureQueryData(detailQuery(params.id)),
  component: CampaignDetail,
  errorComponent: () => (
    <div className="app-shell flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <p className="text-sm text-muted-foreground">We couldn't load this campaign.</p>
        <Link to="/" className="mt-3 block text-primary underline">Back to discovery</Link>
      </div>
    </div>
  ),
  notFoundComponent: () => (
    <div className="app-shell flex min-h-screen items-center justify-center px-6 text-center">
      <Link to="/" className="text-primary underline">Back to discovery</Link>
    </div>
  ),
});

function CampaignDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { data: campaign } = useSuspenseQuery(detailQuery(id));
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  if (!campaign) {
    return (
      <div className="app-shell flex min-h-screen items-center justify-center px-6 text-center">
        <Link to="/" className="text-primary underline">Back to discovery</Link>
      </div>
    );
  }

  const pct = Math.min(100, Math.round((campaign.raised / campaign.goal) * 100));
  const isOrganizer = !!user && !!campaign.creatorId && user.id === campaign.creatorId;

  const share = async () => {
    const url = `${window.location.origin}/campaign/${id}`;
    const text = `Support "${campaign.title}" on Harambee — every shilling counts: ${url}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: campaign.title, text, url });
        return;
      } catch {}
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="app-shell mx-0 max-w-none pb-32 shadow-none">
      <AppHeader back />

      <main className="mx-auto w-full max-w-screen-2xl px-5 py-5 md:px-8 lg:px-12 lg:py-8">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(22rem,2fr)] lg:gap-10">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            {campaign.image && (
              <div className="relative overflow-hidden">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="max-h-[34rem] aspect-[5/4] w-full object-cover md:aspect-[16/7]"
                  suppressHydrationWarning
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground backdrop-blur">
                  {categoryLabel[campaign.category as Category] ?? "Other"}
                </span>
              </div>
            )}
            <h1 className="mt-5 break-words font-display text-2xl font-bold leading-tight md:text-3xl lg:text-4xl">
              {campaign.title}
            </h1>
          </div>

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:self-start">
            <div className="flex items-center gap-3">
              {campaign.organizerPhoto ? (
                <img
                  src={campaign.organizerPhoto}
                  alt={campaign.organizer}
                  loading="lazy"
                  width={80}
                  height={80}
                  className="h-10 w-10 shrink-0 rounded-full object-cover"
                  suppressHydrationWarning
                />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                  {campaign.organizer.charAt(0).toUpperCase()}
                </span>
              )}
              <p className="min-w-0 text-sm text-muted-foreground">
                Organized by <span className="font-semibold text-foreground">{campaign.organizer}</span>
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-2xl font-bold text-primary">{formatKES(campaign.raised)}</p>
                  <p className="text-xs text-muted-foreground">raised of {formatKES(campaign.goal)}</p>
                </div>
                <p className="shrink-0 font-display text-lg font-bold text-foreground">{pct}%</p>
              </div>
              <div className="mt-3">
                <ProgressBar raised={campaign.raised} goal={campaign.goal} />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span><b className="text-foreground">{campaign.donorCount}</b> donors</span>
                <span>
                  {campaign.deadline ? (
                    <><b className="text-foreground">{campaign.daysLeft}</b> days left</>
                  ) : (
                    <b className="text-foreground">No deadline</b>
                  )}
                </span>
              </div>
              {campaign.isAcceptingDonations ? (
                <Button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="mt-5 hidden h-auto w-full rounded-full bg-accent py-4 font-display text-base font-bold text-accent-foreground shadow-none hover:bg-accent/90 lg:inline-flex"
                >
                  Donate Now
                </Button>
              ) : (
                <div className="mt-5 hidden rounded-full bg-secondary py-4 text-center font-display text-base font-bold text-secondary-foreground lg:block">
                  Campaign ended
                </div>
              )}
            </div>
          </aside>

          <article className="min-w-0 lg:col-start-1 lg:row-start-2">
            <section>
              <h2 className="font-display text-base font-bold">The story</h2>
              <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-foreground/85">
                {campaign.story}
              </p>
            </section>

            {isOrganizer && <PostUpdate campaignId={id} />}

            <section className="mt-7">
              <h2 className="font-display text-base font-bold">
                Donors <span className="text-muted-foreground">({campaign.donorCount})</span>
              </h2>
              <div className="mt-3 space-y-2.5">
                {campaign.donors.map((d, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-bold text-primary">
                      {d.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{d.name}</p>
                      <p className="text-[11px] text-muted-foreground">{d.when}</p>
                    </div>
                    <p className="shrink-0 font-display text-sm font-bold text-foreground">{formatKES(d.amount)}</p>
                  </div>
                ))}
                {campaign.donors.length === 0 && (
                  <p className="py-6 text-center text-sm text-muted-foreground">
                    Be the first to give to this harambee.
                  </p>
                )}
              </div>
            </section>

            <section className="mt-7">
              <h2 className="font-display text-base font-bold">Updates</h2>
              <div className="mt-3 space-y-3">
                {campaign.updates.map((u) => (
                  <div key={u.id} className="rounded-lg border border-border bg-card p-4">
                    <p className="text-sm leading-relaxed text-foreground/85">{u.content}</p>
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      <span className="font-semibold text-primary">{campaign.organizer}</span> · {u.when}
                    </p>
                  </div>
                ))}
                {campaign.updates.length === 0 && (
                  <p className="rounded-lg border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
                    The organizer hasn't posted any updates yet.
                  </p>
                )}
              </div>
            </section>

            <Button
              type="button"
              variant="outline"
              onClick={share}
              className="mt-6 h-auto w-full rounded-full py-3.5 text-sm font-semibold"
            >
              <Share2 className="h-4 w-4" />
              Share this harambee
            </Button>
          </article>
        </div>
      </main>

      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[480px] -translate-x-1/2 border-t border-border/60 bg-background/95 px-5 py-4 backdrop-blur-md lg:hidden">
        {campaign.isAcceptingDonations ? (
          <Button
            type="button"
            onClick={() => setOpen(true)}
            className="h-auto w-full rounded-full bg-accent py-4 font-display text-base font-bold text-accent-foreground shadow-none hover:bg-accent/90"
          >
            Donate Now
          </Button>
        ) : (
          <div className="rounded-full bg-secondary py-4 text-center font-display text-base font-bold text-secondary-foreground">
            Campaign ended
          </div>
        )}
      </div>

      {open && (
        <DonateModal
          campaignId={id}
          onClose={() => setOpen(false)}
          onDone={() => navigate({ to: "/campaign/$id", params: { id } })}
        />
      )}
    </div>
  );
}

function PostUpdate({ campaignId }: { campaignId: string }) {
  const post = useServerFn(postCampaignUpdate);
  const queryClient = useQueryClient();
  const [content, setContent] = useState("");
  const [posting, setPosting] = useState(false);

  const submit = async () => {
    const text = content.trim();
    if (!text || posting) return;
    setPosting(true);
    try {
      await post({ data: { campaignId, content: text } });
      setContent("");
      await queryClient.invalidateQueries({ queryKey: ["campaign", campaignId] });
      toast.success("Update posted — your donors can see it now.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't post the update. Try again.");
    } finally {
      setPosting(false);
    }
  };

  return (
    <section className="mt-6 rounded-2xl border border-border bg-card p-4">
      <h2 className="font-display text-base font-bold">Post an update</h2>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={3}
        placeholder="Share a progress update with your donors..."
        className="mt-2 w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary"
      />
      <button
        onClick={submit}
        disabled={posting || content.trim().length < 2}
        className="mt-3 w-full rounded-full bg-primary py-3 font-display text-sm font-bold text-primary-foreground disabled:opacity-50"
      >
        {posting ? "Posting…" : "Post Update"}
      </button>
    </section>
  );
}

const quickAmounts = [200, 500, 1000, 5000];

function DonateModal({
  campaignId,
  onClose,
}: {
  campaignId: string;
  onClose: () => void;
  onDone: () => void;
}) {
  const donate = useServerFn(startDonation);
  const checkStatus = useServerFn(getDonationStatus);
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState(500);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "waiting" | "done">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  const confirm = async () => {
    if (amount <= 0) return;
    setStatus("sending");
    setError("");
    try {
      const res = await donate({
        data: {
          campaignId,
          amount,
          phone,
          donorName: anonymous ? "" : name.trim(),
          isAnonymous: anonymous,
        },
      });
      setStatus("waiting");
      const started = Date.now();
      let result: { status: string; message: string | null; receipt: string | null } = {
        status: "pending",
        message: null,
        receipt: null,
      };
      while (Date.now() - started < 120_000) {
        await new Promise((r) => setTimeout(r, 4000));
        result = await checkStatus({ data: { requestId: res.requestId } });
        if (result.status !== "pending") break;
      }
      if (result.status !== "success") {
        setError(
          result.status === "failed"
            ? result.message || "The payment was cancelled or failed."
            : "We didn't get a confirmation in time. If you paid, it will show up shortly.",
        );
        setStatus("idle");
        return;
      }
      setReference(result.receipt ?? "");
      await queryClient.invalidateQueries({ queryKey: ["campaign", campaignId] });
      await queryClient.invalidateQueries({ queryKey: ["campaigns", "active"] });
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "The donation didn't go through. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-[480px] rounded-t-3xl border-t border-border bg-background p-5 pb-8">
        {status === "done" ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="h-8 w-8" strokeWidth={3} />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">Asante sana!</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Your {formatKES(amount)} has been added to this harambee.
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">Reference {reference}</p>
            <button
              onClick={onClose}
              className="mt-6 w-full rounded-full bg-foreground py-3.5 font-display text-sm font-bold text-background"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Donate with M-Pesa</h3>
              <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-secondary">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <label className="text-xs font-semibold text-muted-foreground">Amount (KES)</label>
              <input
                type="number"
                inputMode="numeric"
                value={amount || ""}
                onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 font-display text-xl font-bold outline-none focus:border-primary"
              />
              <div className="mt-2 flex gap-2">
                {quickAmounts.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAmount(a)}
                    className={
                      "flex-1 rounded-full py-2 text-xs font-semibold transition " +
                      (amount === a ? "bg-foreground text-background" : "bg-secondary text-secondary-foreground")
                    }
                  >
                    {a.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold text-muted-foreground">M-Pesa number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="tel"
                placeholder="07XX XXX XXX"
                className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none focus:border-primary"
              />
            </div>

            {!anonymous && (
              <div className="mt-4">
                <label className="text-xs font-semibold text-muted-foreground">Your name (shown to others)</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Brian K."
                  className="mt-1 w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none focus:border-primary"
                />
              </div>
            )}

            <label className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-4 w-4 accent-[var(--primary)]"
              />
              Give anonymously
            </label>

            {error && <p className="mt-3 text-sm text-flag-red">{error}</p>}

            <button
              onClick={confirm}
              disabled={status === "sending" || status === "waiting" || amount <= 0 || phone.trim().length < 9}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 font-display text-base font-bold text-accent-foreground disabled:opacity-50"
            >
              <MessageCircle className="h-4 w-4" />
              {status === "sending"
                ? "Sending prompt…"
                : status === "waiting"
                  ? "Check your phone and enter your M-Pesa PIN"
                  : `Confirm ${formatKES(amount || 0)}`}
            </button>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              You'll get an M-Pesa prompt on your phone to approve the payment.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
